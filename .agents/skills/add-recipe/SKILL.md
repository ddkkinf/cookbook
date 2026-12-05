---
name: add-recipe
description: >-
  Add or update a recipe in the cookbook workspace (recipe markdown, watercolor
  hero/step illustrations, offline bundle/manifest sync, parser verification,
  and mandatory git commit & push to origin/main). Use whenever the user asks
  to add, create, or revise a recipe in this repository.
---

# Add / Update Cookbook Recipe

This project publishes recipes directly from GitHub (`origin/main`) to GitHub Pages (`docs/`) and syncs them into the Android/PWA app. **Local-only changes will NOT appear in the web or mobile app until bundled, committed, and pushed to `origin/main`.**

## Procedure

### 1. Create or Update the Recipe Markdown
Place new recipes under `recipe/<category>/RECIPE_<ROMANIZED_UPPER>.md`:
- Categories: `korean`, `western`, `japanese`, `chinese` (or a matching folder)
- Match the structure parsed by `docs/index.html` (`parseRecipeMarkdown`):
  - `# <emoji> <Title> 레시피`
  - Short intro paragraph + hero image `![alt](../../docs/images/recipes/<slug>-hero.jpg)`
  - `## 📌 개요` with metadata bullets: `핵심 포인트`, `조리 분량` (e.g. `2인분 기준`), `조리 시간`, `난이도`, `코멘트`, `분류`
  - `## 🛒 재료 (...)` with subsections and 4-column tables: `| 변수 | 재료 | 수량 / 분량 (g·ml) | 손질 및 비고 |`
    - **Scaling classification (`classifyIngredientRole` in `docs/index.html`)**:
      - Liquids/broths (≥80ml) MUST start with `물`, `육수`, `멸치육수`, `다시마물`, or match `물 (또는 육수)` / `물 (사리용 추가)` to receive pot-evaporation scaling (`liquid`).
      - Ingredients containing `고추장` automatically link to the app's Gochujang Ratio Slider.
  - Optional `### 📌 조리 내 계량 변수` (`| 변수 | 항목 | 기준 분량 | 역할 |`)
  - `### 🥣 미리 준비할 용기` (`| 용기 | 용도 및 준비 포인트 |`)
  - `## 🍳 조리 순서 (Instructions)` with `### Step N. ...` (tag prep step with `[재료 손질]`), embed step image `![alt](../../docs/images/recipes/<slug>-step.jpg)`, reference quantities via `{{varKey}}` and `{{servings}}`.
    - Avoid accidental minute numbers in non-timer phrases (e.g. "10분 만에 완성"), since `extractTimersFromStep` turns every `N분`/`N초` in a step into a timer button.
  - `## 🔄 베리에이션` with `### [모드] ...` and `### [옵션] ...` (options use `#### [Step N에 추가]` or `#### [Step N 다음]`). Including `양념육`/`소스`/`미리`/`숙성` in a mode title links the recipe to the `🫙 밀프렙·소스` filter tab.
  - `## 💡 ... (Tips)`

### 2. Generate Matching Watercolor Illustrations (for new recipes)
Use the `image-generator` subagent to generate two 16:9 hand-painted watercolor & fine-ink cookbook illustrations matching existing art in `docs/images/recipes/`:
- `<slug>-hero.jpg`: Finished dish in high-angle three-quarter view on a warm wooden table with side props, soft irregular watercolor border, no text.
- `<slug>-step.jpg`: Key cooking step on a home gas stove with cook's hand, prep bowls, and subway tile kitchen background, no text.

Resize and save both as 1024px-wide JPEGs (`quality 82`):
```bash
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-hero> --out docs/images/recipes/<slug>-hero.jpg
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-step> --out docs/images/recipes/<slug>-step.jpg
```

### 3. Bundle Recipes & Stamp Cache Versions
Run the bundler to update `docs/bundled-recipes.js`, `docs/recipes-manifest.json`, `docs/index.html`, and `docs/sw.js`:
```bash
node scripts/bundle-recipes.mjs --stamp-html
```

### 4. Verify Parsing & Assets
Confirm:
- Every `{{varKey}}` token in the markdown resolves to a defined ingredient, aux variable, or `servings`.
- Liquid/seasoning/main roles and step timers parse cleanly without stray timers.
- Both `images/recipes/<slug>-hero.jpg` and `images/recipes/<slug>-step.jpg` appear in `docs/recipes-manifest.json`.

### 5. Commit & Push to `origin/main` (Mandatory)
Always stage, commit, and push all recipe, image, and generated `docs/` bundle files so GitHub Pages and the Android/PWA app immediately receive the update:
```bash
git add recipe/ docs/images/recipes/ docs/bundled-recipes.js docs/recipes-manifest.json docs/index.html docs/sw.js
git commit -m "feat(recipe): add <english-slug> (<한글명>)"
git push origin main
```
*(Skip push ONLY if the user explicitly asks to keep changes local.)*
