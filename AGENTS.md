# Cookbook Workspace Rules

- **레시피 추가·수정 시 항상 Git 푸시까지 완료할 것:** 이 저장소의 웹페이지(GitHub Pages)와 안드로이드/PWA 앱은 모두 `origin/main`을 기준으로 레시피를 표시·동기화합니다. 사용자가 로컬에만 두라고 명시하지 않는 한, 레시피를 추가하거나 수정한 뒤에는 반드시 아래 순서까지 마무리하세요.
  1. `node scripts/bundle-recipes.mjs --stamp-html` 실행 (`docs/bundled-recipes.js`, `docs/recipes-manifest.json`, `docs/index.html`, `docs/sw.js` 갱신)
  2. 변경된 레시피·이미지·번들 파일을 모두 `git add` → `git commit` → `git push origin main`
- **신규 레시피 작성 절차:** 새 레시피를 추가할 때는 `.agents/skills/add-recipe/SKILL.md` 스킬을 읽고 일러스트 생성, 파서 규칙, 검증, 푸시 절차를 그대로 따르세요.
