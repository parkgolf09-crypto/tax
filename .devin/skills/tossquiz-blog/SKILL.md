---
name: tossquiz-blog
description: tax.tossquiz.com(소득세 계산기 허브) 블로그 글 작성·발행 전용 런북. 사용자가 "블로그 글 써줘", "블로그에 ~ 올려줘", "tax.tossquiz.com 블로그"라고 하면 이 스킬을 먼저 따른다. blogPosts.json 편집 → 정적 페이지 생성 → 빌드 → Cloudflare Pages 배포 → 검증까지의 전체 경로와 인프라 연결 구조, 흔한 오류 예방책을 담고 있다.
---

# tax.tossquiz.com 블로그 발행 런북

## 인프라 연결 구조 (암기)

```
[로컬 PC]
  C:\Users\김태광\Downloads\korean-tax-calculator-hub-6   ← 프로젝트 루트 (여기서 모든 작업)
        │
        ├─ git push ──▶ GitHub kimfaraim-crypto/korean-tax-calculator-hub-6 (main)
        │                 · 코드 백업용. 호스팅과 "직접" 연결 안 됨
        │                 · 토큰: ghp_... (사용자가 제공, git push URL에 포함)
        │
        ├─ npm run build ──▶ dist/  ──▶ zip ──▶ Cloudflare Pages "tax" 프로젝트 수동 업로드
        │                                                    │
        │                                                    └─▶ https://tax.tossquiz.com 서빙
        │                                                    └─▶ https://tax-8v2.pages.dev (pages.dev 도메인)
        │
        └─ npm run toss:build ──▶ korean-tax-calculator.ait ──▶ 토스 콘솔 수동 업로드
                              (apps-in-toss.toss.im, workspace 111217, 앱 korean-tax-calculator)
```

**중요**: Cloudflare Pages "tax" 프로젝트는 Git 연결이 `parkgolf09-crypto/tax` 리포를 바라보고 있지만, 그 리포에는 push 권한이 없다(403). **실제 배포 경로는 대시보드 "Create deployment" 수동 zip 업로드**다. 이 경로만 기억하면 된다.

**오라클 서버와는 무관**하다. 이 프로젝트는 Cloudflare Pages + GitHub + 토스 콘솔만 쓴다.

### ID / URL 모음

| 항목 | 값 |
|---|---|
| 프로젝트 루트 | `C:\Users\김태광\Downloads\korean-tax-calculator-hub-6` |
| 블로그 원본 데이터 | `content/blogPosts.json` |
| 페이지 생성 스크립트 | `scripts/gen-blog-pages.mjs` |
| 생성 결과 | `public/blog/*.html`, `public/blog/category/*.html`, `public/sitemap.xml`, `public/llms.txt` |
| 빌드 산출물 | `dist/` (gitignore 됨) |
| 배포용 zip | `dist-deploy.zip` (프로젝트 루트, gitignore 안 됨 — 커밋 주의) |
| Cloudflare 계정 ID | `2637a2532c253207c173db56941957f2` |
| Pages 프로젝트 | `tax` → `https://dash.cloudflare.com/2637a2532c253207c173db56941957f2/pages/view/tax` |
| 배포 페이지 | `.../pages/view/tax/deployments/new` |
| 운영 도메인 | `tax.tossquiz.com` (+ `tax-8v2.pages.dev`) |
| GitHub 리포 | `https://github.com/kimfaraim-crypto/korean-tax-calculator-hub-6` (main) |
| 토스 콘솔 | `https://apps-in-toss.toss.im/workspace/111217/mini-app/korean-tax-calculator` |
| 운영 이메일 | `mobfas.kotra@gmail.com` |

## 블로그 글 발행 절차 (이 순서대로)

### 1단계: 글 데이터 추가 — `content/blogPosts.json`

배열 끝에 객체를 추가한다. **필수 필드**: `slug`, `title`, `date`, `category`, `excerpt`, `sections`.

```json
{
  "slug": "english-kebab-case-slug",
  "title": "글 제목 (검색 키워드 포함)",
  "date": "2027-02-05",
  "category": "급여·실수령",
  "excerpt": "검색 결과에 보일 1~2문장 요약",
  "sections": [
    { "h": "소제목", "ps": ["문단1", "문단2"] }
  ]
}
```

- `category`는 기존 4개 중 하나 권장: `연말정산` / `급여·실수령` / `퇴직·이직` / `세금신고` (새 카테고리도 자동 생성되지만 통일감이 좋음)
- `date`는 `YYYY-MM-DD`. 기존 글들이 2027-01~02 스케줄이라 그 뒤 날짜로 이어 쓴다
- `slug`는 영문 kebab-case, 파일명·URL이 된다. 중복 금지
- 글감은 **실제 검색 수요 있는 키워드** 우선 (실업급여, 연차수당, 퇴직금, 4대보험, 연말정산, 프리랜서 3.3% 등). 본문은 앱 계산기와 수치가 일치하게 (`logic/` 폴더의 계산 로직 참조)
- `public/blog/*.html`은 **생성물**이다. 직접 수정 금지 — 항상 json을 고치고 재생성

### 2단계: 정적 페이지 재생성 + llms.txt/sitemap 갱신

```bash
cd "C:/Users/김태광/Downloads/korean-tax-calculator-hub-6"
node scripts/gen-blog-pages.mjs
```

- 출력: `blog pages generated: N (index + 카테고리수 + 글수)`
- 이 스크립트가 `public/blog/` 전체, 카테고리 페이지, `public/sitemap.xml`, `public/llms.txt`를 **전부 자동 재생성**한다. llms.txt는 손으로 수정하지 말 것

### 3단계: JSON 문법 검증 (오류 방지)

```bash
node -e "const p=require('./content/blogPosts.json'); console.log(p.length,'posts ok')"
```

### 4단계: 빌드

```bash
npm run build
```

- `dist/`에 public/ 내용 + React 번들이 복사된다. 블로그 글만 추가한 경우에도 반드시 빌드해야 반영된다
- 기존 tsc 에러들(`CalculatorModal.tsx` 등)은 원래 있던 것 — vite build는 타입체크를 안 하므로 무시해도 된다

### 5단계: 배포용 zip 생성 — 반드시 python 사용

```bash
python -c "
import zipfile, os
with zipfile.ZipFile('dist-deploy.zip','w',zipfile.ZIP_DEFLATED) as z:
    for root,dirs,files in os.walk('dist'):
        for f in files:
            p=os.path.join(root,f)
            z.write(p, os.path.relpath(p,'dist').replace(os.sep,'/'))
"
```

**절대 `Compress-Archive`(PowerShell)나 `tar`를 쓰지 말 것.** Compress-Archive는 zip 엔트리명을 `assets\file.js`처럼 백슬래시로 저장해서 Cloudflare Pages가 경로를 못 찾고 SPA 셸(index.html)만 반환하는 장애가 난다(2026-12-05 실제 발생). python zipfile은 `/` 구분자를 보장한다.

### 6단계: Cloudflare Pages 업로드 (ego-browser)

Ego Lite 브라우저로 대시보드에 로그인된 상태에서:

```
taskSpace(1) → page.goto("https://dash.cloudflare.com/2637a2532c253207c173db56941957f2/pages/view/tax/deployments/new")
→ input[type=file][accept='.zip'] 에 dist-deploy.zip setInputFiles
→ "Save and deploy" 버튼 클릭
```

- 업로드 후 파일 목록에 `blog\...`가 아니라 `blog/...` 형태(슬래시)로 표시되는지 확인
- 대시보드 SPA는 로딩이 느리니 `waitForTimeout(8000~10000)` 충분히 줄 것

### 7단계: 검증 (필수)

```bash
# 새 글 페이지 (308 리다이렉트되므로 -L 필수, 최종 URL은 .html 없는 clean URL)
curl -sL -o /dev/null -w "%{http_code}\n" "https://tax.tossquiz.com/blog/<slug>.html"
# 블로그 인덱스에 카테고리/새 글이 보이는지
curl -sL "https://tax.tossquiz.com/blog/" | grep -o 'class="cat">[^<]*' | sort | uniq -c
# 서브 리소스가 HTML이 아니라 실제 JS/CSS인지 (백슬래시 버그 재발 체크)
curl -s -o /dev/null -w "%{content_type} %{size_download}B\n" "https://tax-8v2.pages.dev/assets/<실제해시>.js"
# llms.txt, sitemap
curl -s -o /dev/null -w "%{http_code}\n" "https://tax.tossquiz.com/llms.txt"
```

정상 기준: 글 페이지 200 + `<title>`이 글 제목, 인덱스에 카테고리 칩 보임, `.js` 응답이 `application/javascript`.

### 8단계: GitHub 커밋·푸시 (코드 백업)

```bash
git add content/blogPosts.json scripts/gen-blog-pages.mjs public/blog public/llms.txt public/sitemap.xml
git commit -m "feat: 블로그 글 추가 - <제목 요약>"
git push https://ghp_***@github.com/kimfaraim-crypto/korean-tax-calculator-hub-6.git HEAD:main
```

- `dist/`, `dist-deploy.zip`은 커밋하지 않는다
- 토큰은 사용자가 제공한 PAT. `origin` 리모트(parkgolf09-crypto/tax)는 건드리지 않는다

## 토스앱과의 관계

- 블로그 글은 **웹사이트 전용**. 토스 미니앱 안에는 `components/BlogModal.tsx`가 `content/blogPosts.json`을 직접 import해서 표시 — 즉 **json에 글을 추가하면 앱 안 블로그에도 자동 반영**된다. 단, 앱에 반영하려면 `npm run toss:build` → 콘솔에 새 `.ait` 업로드 + 재심사가 필요하다
- 웹사이트 배포와 토스앱 배포는 완전히 별개 파이프라인이다

## 흔한 오류와 예방

| 증상 | 원인 | 해결 |
|---|---|---|
| 모든 페이지가 index.html 내용만 보임 | zip이 백슬래시 경로로 생성됨 | python zipfile로 재생성 후 재업로드 |
| `node -e require` JSON 에러 | blogPosts.json 쉼표/따옴표 실수 | JSON 검증 먼저 실행, 에러 라인 확인 |
| 글은 있는데 카테고리/목록에 안 나옴 | gen 스크립트 미실행 또는 빌드 미실행 | 2→4단계 순서대로 재실행 |
| 배포 후 옛날 내용 | Cloudflare 캐시 또는 이전 배포가 프로덕션 | deployments 목록에서 최신 배포 확인, `?x=1` 쿼리로 우회 확인 |
| llms.txt에 새 글이 없음 | 예전엔 수동 파일이었음 → 이제 gen 스크립트가 자동 생성 | 최신 스크립트로 재생성하면 해결 |
| 대시보드 버튼 클릭이 안 먹음 | SPA 로딩 미완 | waitForTimeout 늘리고 재시도 |

## 사용자에게 보고할 때

- 발행 완료 후: 새 글 제목, URL(`https://tax.tossquiz.com/blog/<slug>`), 카테고리, 총 글 수, GitHub 커밋 해시를 간단히 알려준다
- 토스앱 반영이 필요하면 별도로 안내한다 (재빌드+재심사 필요)
