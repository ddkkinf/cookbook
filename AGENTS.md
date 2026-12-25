# Cookbook Workspace Rules

- **레시피 전용 저장소:** 이 저장소(`cookbook`)는 레시피 마크다운(`recipe/`), 레시피 일러스트(`images/recipes/`), 그리고 앱 동기화용 매니페스트(`recipes-manifest.json`)만 보관합니다. 앱 코드(웹/PWA·안드로이드)는 형제 저장소인 `../cookbook-app` (`ddkkinf/cookbook-app`)에서 관리합니다.
- **레시피 추가·수정 시 항상 Git 푸시까지 완료할 것:** `cookbook-app`의 웹앱(Vercel: `https://cookbook-app-two.vercel.app`)과 안드로이드/PWA 앱은 모두 `ddkkinf/cookbook`의 `origin/main`을 기준으로 레시피를 실시간 동기화합니다. 사용자가 로컬에만 두라고 명시하지 않는 한, 레시피를 추가하거나 수정한 뒤에는 반드시 아래 순서까지 마무리하세요.
  1. `node scripts/generate-manifest.mjs` 실행 (`recipes-manifest.json` 갱신)
  2. 변경된 레시피·이미지·매니페스트 파일을 모두 `git add` → `git commit` → `git push origin main`
- **신규 레시피 작성 절차:** 새 레시피를 추가할 때는 `.agents/skills/add-recipe/SKILL.md` 스킬을 읽고 일러스트 생성, 파서 규칙, 검증, 푸시 절차를 그대로 따르세요.
- **앱 기능 변경 시 스킬 동시 갱신:** `../cookbook-app`에서 레시피 파싱·계량·타이머·메타데이터 등 레시피 작성 규칙에 영향을 주는 기능을 추가하거나 변경할 때는, 반드시 이 저장소의 `.agents/skills/add-recipe/SKILL.md`(및 필요 시 `README.md`·`CLAUDE.md`)도 함께 업데이트해 참여자/Fork 사용자가 항상 최신 기준으로 레시피를 작성할 수 있게 유지하세요.
