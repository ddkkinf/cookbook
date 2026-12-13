# 📖🍳 개발자의레시피 · Cookbook Recipes Repository

**개발자의레시피**에서 사용하는 마크다운(`.md`) 레시피 원본과 수채화 일러스트를 보관하는 **레시피 전용 데이터 저장소**입니다.  
이 저장소의 `recipe/` 폴더에 마크다운 레시피를 추가하고 `main` 브랜치에 푸시하면, 별도 앱 저장소인 [`ddkkinf/cookbook-app`](https://github.com/ddkkinf/cookbook-app)의 **웹앱(PWA)**과 **안드로이드 앱**에 자동으로 반영됩니다!

* 🌐 **웹앱 실행 (Vercel · 아이폰 PWA):** [https://cookbook-app-two.vercel.app/](https://cookbook-app-two.vercel.app/)
* 📲 **안드로이드 앱(APK) 최신 다운로드:** [dev-cook.apk 바로 받기](https://github.com/ddkkinf/cookbook-app/releases/latest/download/dev-cook.apk) · [릴리스 페이지](https://github.com/ddkkinf/cookbook-app/releases) *(GitHub 로그인 필요)*
* 💻 **앱 소스 저장소:** [https://github.com/ddkkinf/cookbook-app](https://github.com/ddkkinf/cookbook-app)

---

## 📂 디렉토리 구조

```text
cookbook/
├── .github/workflows/
│   └── sync-recipes-manifest.yml   # recipe/ 또는 images/recipes/ 변경 시 recipes-manifest.json 자동 갱신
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
