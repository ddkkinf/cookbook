---
name: add-recipe
description: >-
  Add or update a recipe in the cookbook workspace (recipe markdown, watercolor
  hero/step illustrations, recipes-manifest.json sync, parser verification,
  and git commit & push). Use whenever a user or contributor asks to add,
  create, or revise a recipe in this repository or its forks.
---

# Add / Update Cookbook Recipe

This repository (`cookbook` or any fork of it) stores **recipes and illustrations only**. The companion app (`cookbook-app` — Web/PWA and Android) reads `recipes-manifest.json`, `recipe/**/*.md`, and `images/recipes/*` directly from the configured repository's `main` branch.

> **Contributor / Fork Note:**
> - **Repository owners / personal forks:** Commit and push to `origin/main` (running `node scripts/generate-manifest.mjs` first) so the app syncs immediately.
> - **Pull Request contributors:** Add/edit the recipe on a feature branch, run `node scripts/generate-manifest.mjs` to verify locally, and open a PR to `main`. (GitHub Actions `.github/workflows/sync-recipes-manifest.yml` also auto-syncs `recipes-manifest.json` on merge to `main`.)

## Procedure

### 1. Create or Update the Recipe Markdown
Place new recipes under `recipe/<category>/RECIPE_<ROMANIZED_UPPER>.md`:
- Categories: `korean`, `western`, `japanese`, `chinese` (or a matching folder)
- Match the structure parsed by `cookbook-app/docs/index.html` (`parseRecipeMarkdown`):
  - `# <emoji> <Title> 레시피`
  - Short intro paragraph + optional hero image `![alt](../../images/recipes/<slug>-hero.jpg)`
  - `## 📌 개요` with metadata bullets: `핵심 포인트`, `조리 분량` (e.g. `2인분 기준`), `조리 시간`, `난이도`, `코멘트`, `분류`
  - `## 🛒 재료 (...)` with subsections and 4-column tables: `| 변수 | 재료 | 수량 / 분량 | 손질 및 비고 |`
    - **Single Canonical Unit Convention (중요):** Do NOT write dual parenthetical units like `2큰술 (약 30ml)` or `1/2개 (약 100g)`. Write **one single clean canonical unit** per ingredient — `cookbook-app` has a built-in culinary unit conversion table (`CULINARY_SEASONING_PROFILES` & `CULINARY_COUNT_PROFILES`) that automatically converts between `큰술·작은술·컵` ↔ `g·ml` and `개·대·알` ↔ `g` according to the user's unit settings:
      - Liquids & oils: `ml` or `L` (e.g. `30ml`, `200ml`, `1L`)
      - Dry seasonings, pastes, meats, noodles: `g` (e.g. `10g`, `300g`)
      - Whole countable produce/items: `개`, `대`, `알`, `줄`, `장`, `조각`, `공기`, `마리`, `봉지` (e.g. `1/2개`, `1대`, `4개`)
      - In `## 🍳 조리 순서`, ALWAYS reference amounts via `{{varKey}}` and NEVER write a second hardcoded unit next to `{{varKey}}` (e.g. write `식용유({{oil}})의 2/3 분량`, NOT `식용유({{oil}})의 2/3 분량(약 1큰술)`).
    - **Main-Ingredient Quantity Scaling (`⚖️ 주재료 기준` 탭 연동 — 중요):**
      - `cookbook-app` lets users scale a recipe either by **인분 기준** or by **주재료 기준** (entering the exact weight/count of a main ingredient, e.g. `달걀 5개` or `돼지고기 400g`).
      - Put the recipe's **primary main ingredient first** in the ingredient table (and in each `[모드]` variation's ingredient table) with a clear single numeric amount and unit (e.g. `4개`, `300g`, `180g`). The app automatically picks the first `main` ingredient as the default anchor and lists additional `main` ingredients in the anchor dropdown.
    - **Scaling classification (`classifyIngredientRole`)**:
      - Liquids/broths (≥80ml) MUST start with `물`, `육수`, `멸치육수`, `다시마물`, or match `물 (또는 육수)` / `물 (사리용 추가)` to receive pot-evaporation scaling (`liquid`).
      - Ingredients containing `고추장` automatically link to the app's Gochujang Ratio Slider.
  - Optional `### 📌 조리 내 계량 변수` (`| 변수 | 항목 | 기준 분량 | 역할 |`)
  - `### 🥣 미리 준비할 용기` (`| 용기 | 용도 및 준비 포인트 |`)
  - `## 🍳 조리 순서 (Instructions)` with `### Step N. ...` (tag prep step with `[재료 손질]`), optional step image `![alt](../../images/recipes/<slug>-step.jpg)`, reference quantities via `{{varKey}}` and `{{servings}}`.
    - **Explicit Named Timers (중요):** At the end of every step that needs cooking timers (including variation modes and addons), explicitly name each timer using a blockquote directive so simultaneous multi-timers are unmistakably identifiable:
      - `> ⏱️ **타이머:** \`파기름 향 내기 (30초)\` | \`토마토·양념 육즙 볶기 (1분 30초)\``
      - If a step mentions a time word in passing (e.g. "1분 만에 끝나므로 미리 준비") that should NOT create a timer button, write `> ⏱️ **타이머:** 없음`.
  - `## 🔄 베리에이션` with `### [모드] ...` and `### [옵션] ...` (options use `#### [Step N에 추가]` or `#### [Step N 다음]`). Including `양념육`/`소스`/`미리`/`숙성` in a mode title links the recipe to the `🫙 밀프렙·소스` filter tab.
  - `## 💡 ... (Tips)`

#### Minimal Recipe Skeleton (Reference)
```markdown
# 🍳 <요리명> 레시피

<한두 문장 소개>

![완성 일러스트](../../images/recipes/<slug>-hero.jpg)

---

## 📌 개요
<요리 원리 및 핵심 요약>

* **핵심 포인트:** ...
* **조리 분량:** 2인분 기준
* **조리 시간:** 약 15분
* **난이도:** 쉬움
* **코멘트:** 
* **분류:** 한식

---

## 🛒 재료 (2인분 기준)

### 1. 주재료
| 변수 | 재료 | 수량 / 분량 | 손질 및 비고 |
| :--- | :--- | :--- | :--- |
| `main_item` | **핵심 주재료** | 300g | 첫 행에 핵심 주재료를 배치 (주재료 기준 계량 기본값) |
| `onion` | **양파** | 1/2개 | 채 썰기 |

### 2. 양념
| 변수 | 재료 | 수량 / 분량 | 손질 및 비고 |
| :--- | :--- | :--- | :--- |
| `soy` | **진간장** | 30ml | |
| `oil` | **식용유** | 15ml | |

### 🥣 미리 준비할 용기
| 용기 | 용도 및 준비 포인트 |
| :--- | :--- |
| **코팅 프라이팬** | 중강불 볶음용 |

---

## 🍳 조리 순서 (Instructions)

### Step 1. [재료 손질] 재료 준비하기
1. **핵심 주재료(`{{main_item}}`)**와 **양파(`{{onion}}`)**를 먹기 좋게 썹니다.
> ⏱️ **타이머:** 없음

### Step 2. 볶아 완성하기
1. 팬에 **식용유 `{{oil}}`**을 두르고 중강불에서 **3분간** 볶은 뒤 **진간장 `{{soy}}`**을 넣어 `{{servings}}` 요리를 완성합니다.
![조리 과정 일러스트](../../images/recipes/<slug>-step.jpg)
> ⏱️ **타이머:** `중강불 재료 볶기 (3분)`

---

## 💡 셰프의 꿀팁 (Tips)
* ...
```

### 2. Generate Matching Watercolor Illustrations (Recommended for New Recipes)
If an image-generation tool or `image-generator` subagent is available, generate two 16:9 hand-painted watercolor & fine-ink cookbook illustrations matching existing art in `images/recipes/`:
- `<slug>-hero.jpg`: Finished dish in high-angle three-quarter view on a warm wooden table with side props, soft irregular watercolor border, no text.
- `<slug>-step.jpg`: Key cooking step on a home gas stove with cook's hand, prep bowls, and subway tile kitchen background, no text.

Resize and save both as 1024px-wide JPEGs (`quality 82`):
```bash
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-hero> --out images/recipes/<slug>-hero.jpg
sips -Z 1024 -s format jpeg -s formatOptions 82 <src-step> --out images/recipes/<slug>-step.jpg
```
*(If no image generator is available, omit the `![...]` image lines from the markdown — `cookbook-app` renders image-free recipes cleanly.)*

### 3. Regenerate `recipes-manifest.json`
Run the manifest generator:
```bash
node scripts/generate-manifest.mjs
```

### 4. Verify Parsing & Assets
Confirm:
- Every `{{varKey}}` token in the markdown resolves to a defined ingredient, aux variable, or `servings`.
- No dual parenthetical units like `2큰술 (약 30ml)` remain in ingredient tables.
- The first `main` ingredient in the base recipe (and each `[모드]`) has a clean single numeric quantity & unit for `⚖️ 주재료 기준` scaling.
- Liquid/seasoning/main roles and step timers parse cleanly without stray timers.
- Any referenced `images/recipes/<slug>-hero.jpg` and `images/recipes/<slug>-step.jpg` exist and appear in `recipes-manifest.json`.

### 5. Commit & Push (or Open PR)
Stage, commit, and push all recipe, image, and generated `recipes-manifest.json` files so `cookbook-app` (Web/PWA and Android) receives the update:
```bash
git add recipe/ images/recipes/ recipes-manifest.json
git commit -m "feat(recipe): add <english-slug> (<한글명>)"
git push origin main
```
*(For PR contributors, push to your feature branch and open a Pull Request against `main`. Skip push ONLY if the user explicitly asks to keep changes local.)*
