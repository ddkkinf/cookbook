# 📖🍳 개발자의레시피 · Cookbook Recipes Repository

**개발자의레시피**에서 사용하는 마크다운(`.md`) 레시피 원본과 수채화 일러스트를 보관하는 **레시피 전용 데이터 저장소**입니다.  
이 저장소의 `recipe/` 폴더에 마크다운 레시피를 추가하고 `main` 브랜치에 푸시하면, 별도 앱 저장소인 [`ddkkinf/cookbook-app`](https://github.com/ddkkinf/cookbook-app)의 **웹앱(PWA)**과 **안드로이드 앱**에 자동으로 반영됩니다!

* 🌐 **웹앱 실행 (Vercel · 아이폰 PWA):** [https://cookbook-app-two.vercel.app/](https://cookbook-app-two.vercel.app/)
* 📲 **안드로이드 앱(APK) 최신 다운로드:** [dev-cook.apk 바로 받기](https://github.com/ddkkinf/cookbook/releases/latest/download/dev-cook.apk) · [릴리스 페이지](https://github.com/ddkkinf/cookbook/releases)
* 💻 **앱 소스 저장소:** [https://github.com/ddkkinf/cookbook-app](https://github.com/ddkkinf/cookbook-app) *(Private)*

---

## 🤝 레시피 기여 & Fork해서 나만의 레시피북 만들기

이 저장소에는 AI 코딩 에이전트(Antigravity, Claude Code, Codex 등)가 **개발자의레시피 앱 포맷에 맞춰 자동으로 레시피를 작성·검증**할 수 있도록 레시피 작성 스킬과 규칙이 함께 포함되어 있습니다.

* 📘 **레시피 작성 표준 스킬:** [.agents/skills/add-recipe/SKILL.md](./.agents/skills/add-recipe/SKILL.md)
* 🤖 **에이전트 가이드:** [AGENTS.md](./AGENTS.md) · [CLAUDE.md](./CLAUDE.md)

### 방법 1. 이 저장소에 레시피 기여하기 (Pull Request)
1. 이 저장소를 **Fork**하고 로컬로 클론합니다.
2. AI 에이전트로 저장소를 연 뒤 예: `"김치찌개 레시피 추가해줘"`처럼 요청하거나, [.agents/skills/add-recipe/SKILL.md](./.agents/skills/add-recipe/SKILL.md)의 템플릿을 참고해 `recipe/<분류>/RECIPE_<영문대문자>.md`를 작성합니다.
3. 아래 명령으로 매니페스트를 갱신하고 검증한 뒤 **Pull Request**를 올려주세요.
   ```bash
   node scripts/generate-manifest.mjs
   ```
   *(PR이 `main`에 머지되면 GitHub Actions가 `recipes-manifest.json`을 자동 동기화하고 앱에 즉시 반영됩니다.)*

### 방법 2. Fork해서 나만의 레시피북으로 사용하기
1. 이 저장소를 본인 GitHub 계정으로 **Fork**합니다.
2. 내 Fork 저장소에 원하는 레시피를 추가하고 `main` 브랜치에 푸시합니다.
3. [개발자의레시피 웹앱](https://cookbook-app-two.vercel.app/) 또는 안드로이드 앱의 **⚙️ 설정 → 레시피 저장소 설정**에서 저장소를 `본인아이디/cookbook`으로 변경하면, 내 Fork의 레시피가 실시간으로 동기화됩니다!

### 레시피 작성 핵심 규칙 (요약)
* **단일 표준 단위 사용:** `2큰술 (약 30ml)`처럼 이중 표기하지 않고 `30ml`, `300g`, `4개` 등 하나의 표준 단위만 작성합니다. *(앱이 사용자 설정에 따라 큰술·작은술·컵 ↔ g·ml, 개·대 ↔ g을 자동 변환합니다.)*
* **주재료 기준 계량 연동:** 재료 테이블 **첫 번째 행에 핵심 주재료**를 두면 앱의 `⚖️ 주재료 기준` 탭에서 해당 재료 용량(예: 달걀 5개, 돼지고기 400g) 입력만으로 전체 재료가 자동 환산됩니다.
* **변수 & 타이머:** 조리 순서에는 `{{varKey}}`로 계량을 연동하고, 각 단계 끝에 `> ⏱️ **타이머:** \`단계명 (시간)\`` 또는 `> ⏱️ **타이머:** 없음`을 명시합니다.
* **일러스트 (선택):** 수채화 완성(`-hero.jpg`)·조리 과정(`-step.jpg`) 일러스트가 없어도 앱에서 정상 표시됩니다.

---

## 📂 디렉토리 구조

```text
cookbook/
├── .agents/skills/add-recipe/
│   └── SKILL.md                    # AI 에이전트·기여자용 레시피 작성 표준 스킬 및 템플릿
├── .github/workflows/
│   └── sync-recipes-manifest.yml   # recipe/ 또는 images/recipes/ 변경 시 recipes-manifest.json 자동 갱신
├── AGENTS.md / CLAUDE.md           # AI 코딩 도구용 저장소 규칙
├── images/
│   └── recipes/                    # 각 레시피의 완성(hero)·조리 과정(step) 수채화 일러스트
├── recipe/
│   ├── korean/                     # 한식 레시피
│   ├── western/                    # 양식 레시피
│   ├── japanese/                   # 일식 레시피
│   └── chinese/                    # 중식 레시피
├── recipes-manifest.json           # cookbook-app이 1회 요청으로 읽는 레시피·이미지 매니페스트 (자동 생성)
└── scripts/
    └── generate-manifest.mjs       # recipe/**/*.md + images/recipes/* -> recipes-manifest.json 생성 스크립트
```

---

## 🛠️ 레시피 추가 / 수정 후 매니페스트 갱신

```bash
node scripts/generate-manifest.mjs
git add recipe/ images/recipes/ recipes-manifest.json
git commit -m "feat(recipe): add <slug> (<한글명>)"
git push origin main
```
