---
name: add-recipe
description: >-
  Add or update a recipe in the cookbook workspace (recipe markdown, watercolor
  hero/step illustrations, recipes-manifest.json sync, parser verification,
  and mandatory git commit & push to origin/main). Use whenever the user asks
  to add, create, or revise a recipe in this repository.
---

# Add / Update Cookbook Recipe

This repository (`ddkkinf/cookbook`) stores **recipes and illustrations only**. The companion app repository (`ddkkinf/cookbook-app`) reads `recipes-manifest.json`, `recipe/**/*.md`, and `images/recipes/*` directly from `origin/main`. **Local-only changes will NOT appear in the web or mobile app until manifest-synced, committed, and pushed to `origin/main`.**

## Procedure

### 1. Create or Update the Recipe Markdown
Place new recipes under `recipe/<category>/RECIPE_<ROMANIZED_UPPER>.md`:
- Categories: `korean`, `western`, `japanese`, `chinese` (or a matching folder)
- Match the structure parsed by `cookbook-app/docs/index.html` (`parseRecipeMarkdown`):
  - `# <emoji> <Title> 레시피`
  - Short intro paragraph + hero image `![alt](../../images/recipes/<slug>-hero.jpg)`
  - `## 📌 개요` with metadata bullets: `핵심 포인트`, `조리 분량` (e.g. `2인분 기준`), `조리 시간`, `난이도`, `코멘트`, `분류`
  - `## 🛒 재료 (...)` with subsections and 4-column tables: `| 변수 | 재료 | 수량 / 분량 | 손질 및 비고 |`
    - **Single Canonical Unit Convention (중요):** Do NOT write dual parenthetical units like `2큰술 (약 30ml)` or `1/2개 (약 100g)`. Write **one single clean canonical unit** per ingredient — `cookbook-app` has a built-in culinary unit conversion table (`CULINARY_SEASONING_PROFILES` & `CULINARY_COUNT_PROFILES`) that automatically converts between `큰술·작은술·컵` ↔ `g·ml` and `개·대·알` ↔ `g` according to the user's unit settings:
      - Liquids & oils: `ml` or `L` (e.g. `30ml`, `200ml`, `1L`)
      - Dry seasonings, pastes, meats, noodles: `g` (e.g. `10g`, `300g`)
      - Whole countable produce/items: `개`, `대`, `알`, `줄`, `장`, `조각`, `공기` (e.g. `1/2개`, `1대`, `3개`)
      - In `## 🍳 조리 순서`, ALWAYS reference amounts via `{{varKey}}` and NEVER write a second hardcoded unit next to `{{varKey}}` (e.g. write `식용유({{oil}})의 2/3 분량`, NOT `식용유({{oil}})의 2/3 분량(약 1큰술)`).
    - **Scaling classification (`classifyIngredientRole`)**:
      - Liquids/broths (≥80ml) MUST start with `물`, `육수`, `멸치육수`, `다시마물`, or match `물 (또는 육수)` / `물 (사리용 추가)` to receive pot-evaporation scaling (`liquid`).
      - Ingredients containing `고추장` automatically link to the app's Gochujang Ratio Slider.
  - Optional `### 📌 조리 내 계량 변수` (`| 변수 | 항목 | 기준 분량 | 역할 |`)
  - `### 🥣 미리 준비할 용기` (`| 용기 | 용도 및 준비 포인트 |`)
  - `## 🍳 조리 순서 (Instructions)` with `### Step N. ...` (tag prep step with `[재료 손질]`), embed step image `![alt](../../images/recipes/<slug>-step.jpg)`, reference quantities via `{{varKey}}` and `{{servings}}`.
    - **Explicit Named Timers (중요):** At the end of every step that needs cooking timers (including variation modes and addons), explicitly name each timer using a blockquote directive so simultaneous multi-timers are unmistakably identifiable:
      - `> ⏱️ **타이머:** \`파기름 향 내기 (30초)\` | \`토마토·양념 육즙 볶기 (1분 30초)\``
      - If a step mentions a time word in passing (e.g. "1분 만에 끝나므로 미리 준비") that should NOT create a timer button, write `> ⏱️ **타이머:** 없음`.
  - `## 🔄 베리에이션` with `### [모드] ...` and `### [옵션] ...` (options use `#### [Step N에 추가]` or `#### [Step N 다음]`). Including `양념육`/`소스`/`미리`/`숙성` in a mode title links the recipe to the `🫙 밀프렙·소스` filter tab.
  - `## 💡 ... (Tips)`

### 2. Generate Matching Watercolor Illustrations (for new recipes)
Use the `image-generator` subagent to generate two 16:9 hand-painted watercolor & fine-ink cookbook illustrations matching existing art in `images/recipes/`:
- `<slug>-hero.jpg`: Finished dish in high-angle three-quarter view on a warm wooden table with side props, soft irregular watercolor border, no text.
- `<slug>-step.jpg`: Key cooking step on a home gas stove with cook's hand, prep bowls, and subway tile kitchen background, no text.

Resize and save both as 1024px-wide JPEGs (`quality 82`):
```bash
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-hero> --out images/recipes/<slug>-hero.jpg
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-step> --out images/recipes/<slug>-step.jpg
```

### 3. Regenerate `recipes-manifest.json`
Run the manifest generator:
```bash
node scripts/generate-manifest.mjs
```

### 4. Verify Parsing & Assets
Confirm:
- Every `{{varKey}}` token in the markdown resolves to a defined ingredient, aux variable, or `servings`.
- Liquid/seasoning/main roles and step timers parse cleanly without stray timers.
- Both `images/recipes/<slug>-hero.jpg` and `images/recipes/<slug>-step.jpg` appear in `recipes-manifest.json`.

### 5. Commit & Push to `origin/main` (Mandatory)
Always stage, commit, and push all recipe, image, and generated `recipes-manifest.json` files so `cookbook-app` (Web/PWA and Android) immediately receives the update:
```bash
git add recipe/ images/recipes/ recipes-manifest.json
git commit -m "feat(recipe): add <english-slug> (<한글명>)"
git push origin main
```
*(Skip push ONLY if the user explicitly asks to keep changes local.)*
