import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const recipeDir = path.join(rootDir, 'recipe');
const imagesDir = path.join(rootDir, 'images', 'recipes');
const outManifestPath = path.join(rootDir, 'recipes-manifest.json');
const trackedOnly = process.argv.includes('--tracked-only');

// Identical algorithm to computeRecipesHash() in cookbook-app/docs/index.html
function computeRecipesHash(items) {
    if (!Array.isArray(items) || items.length === 0) return '0:0:0000000000000000';
    const sorted = [...items]
        .filter(it => it && it.path && typeof it.content === 'string')
        .sort((a, b) => (a.path < b.path ? -1 : (a.path > b.path ? 1 : 0)));
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    let totalLen = 0;
    for (let idx = 0; idx < sorted.length; idx++) {
        const chunk = sorted[idx].path + '\n' + sorted[idx].content.replace(/\r\n/g, '\n');
        totalLen += chunk.length;
        for (let i = 0; i < chunk.length; i++) {
            const c = chunk.charCodeAt(i);
            h1 ^= c;
            h1 = Math.imul(h1, 0x01000193);
            h2 ^= (c + i);
            h2 = Math.imul(h2, 0x85ebca6b);
        }
    }
    const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
    const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
    return `${sorted.length}:${totalLen}:${hex1}${hex2}`;
}

function getTrackedPathsSet() {
    try {
        const out = execFileSync(
            'git',
            ['ls-files'],
            { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
        );
        return new Set(out.split(/\r?\n/).map(s => s.trim()).filter(Boolean));
    } catch (_) {
        return null;
    }
}

function getRecipeAddedAt(relPath, fullPath) {
    try {
        const out = execFileSync(
            'git',
            ['log', '--diff-filter=A', '--follow', '--format=%aI', '--', relPath],
            { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
        ).trim();
        if (out) {
            const lines = out.split(/\r?\n/).filter(Boolean);
            return lines[lines.length - 1];
        }
    } catch (_) {}
    try {
        return fs.statSync(fullPath).mtime.toISOString();
    } catch (_) {
        return new Date().toISOString();
    }
}

function collectMarkdownFiles(dir, trackedSet = null) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    let results = [];
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(collectMarkdownFiles(fullPath, trackedSet));
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
            const relPath = path.relative(rootDir, fullPath).split(path.sep).join('/');
            if (trackedSet && !trackedSet.has(relPath)) continue;
            const content = fs.readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n');
            const addedAt = getRecipeAddedAt(relPath, fullPath);
            results.push({ path: relPath, addedAt, content });
        }
    }
    return results;
}

function collectImageHashes(dir, trackedSet = null) {
    if (!fs.existsSync(dir)) return {};
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const hashes = {};
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            Object.assign(hashes, collectImageHashes(fullPath, trackedSet));
        } else if (entry.isFile() && /\.(?:jpg|jpeg|png|webp|svg|gif)$/i.test(entry.name)) {
            const relPath = path.relative(rootDir, fullPath).split(path.sep).join('/');
            if (trackedSet && !trackedSet.has(relPath)) continue;
            const buf = fs.readFileSync(fullPath);
            hashes[relPath] = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
        }
    }
    return Object.fromEntries(Object.entries(hashes).sort(([a], [b]) => a.localeCompare(b)));
}

const trackedSet = trackedOnly ? getTrackedPathsSet() : null;
const items = fs.existsSync(recipeDir) ? collectMarkdownFiles(recipeDir, trackedSet) : [];
items.sort((a, b) => a.path.localeCompare(b.path));

const contentHash = computeRecipesHash(items);
const imageHashes = collectImageHashes(imagesDir, trackedSet);
const nowIso = new Date().toISOString();

const manifestPayload = {
    generatedAt: nowIso,
    contentHash,
    imageHashes,
    items
};
fs.writeFileSync(outManifestPath, JSON.stringify(manifestPayload, null, 2) + '\n', 'utf8');

console.log(`Generated recipes-manifest.json: ${items.length} recipe(s) & ${Object.keys(imageHashes).length} image hash(es) (hash=${contentHash})`);
