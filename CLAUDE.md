# Claude Code Instructions

이 저장소(`cookbook`)에서 레시피를 추가하거나 수정할 때는 [AGENTS.md](./AGENTS.md)와 [.agents/skills/add-recipe/SKILL.md](./.agents/skills/add-recipe/SKILL.md)의 규칙과 절차를 그대로 따르세요.

핵심 요약:
1. 레시피 마크다운은 `recipe/<category>/RECIPE_<ROMANIZED_UPPER>.md`에 작성합니다.
2. 재료 수량은 단일 표준 단위(`ml`, `L`, `g`, `개`, `대`, `마리` 등)만 적고, 핵심 주재료를 테이블 첫 행에 배치해 앱의 **인분 기준 / 주재료 기준** 자동 계량이 정상 동작하게 합니다.
3. 조리 단계마다 `{{varKey}}` 변수와 명시적 타이머 지시자(`> ⏱️ **타이머:** ...` 또는 `없음`)를 작성합니다.
4. 변경 후 `node scripts/generate-manifest.mjs`로 `recipes-manifest.json`을 갱신하고 커밋·푸시(또는 PR)합니다.
