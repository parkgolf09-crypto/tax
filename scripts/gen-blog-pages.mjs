// content/blogPosts.json → public/blog/ 정적 페이지 생성
// 사용: node scripts/gen-blog-pages.mjs  (블로그 글 추가/수정 후 실행)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const posts = JSON.parse(readFileSync(join(root, 'content/blogPosts.json'), 'utf8'));
const outDir = join(root, 'public', 'blog');
mkdirSync(outDir, { recursive: true });

const SITE = 'https://tax.tossquiz.com';
const SITE_NAME = '소득세 계산기 허브';

const CSS = `
  body { font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif; background:#f4f5f2; color:#20262b; margin:0; padding:24px 16px 64px; line-height:1.8; }
  .wrap { max-width:720px; margin:0 auto; background:#fff; border-radius:12px; padding:32px 26px; box-shadow:0 1px 2px rgba(20,30,25,.06),0 8px 24px rgba(20,30,25,.10); }
  h1 { font-size:28px; letter-spacing:3px; font-weight:800; color:#20262b; margin:0 0 8px; }
  h2 { font-size:19px; letter-spacing:1px; font-weight:700; color:#20262b; margin:32px 0 8px; padding-bottom:6px; border-bottom:1px solid #d8dbd3; }
  h3 { font-size:17px; font-weight:700; color:#20262b; margin:24px 0 8px; }
  p, li { font-size:16px; }
  .lead { color:#5a6168; }
  .date { color:#8a9098; font-size:14px; }
  .back { margin:0 0 20px; }
  .back a { color:#1e5aa8; text-decoration:none; font-size:14px; font-weight:600; }
  a { color:#1e5aa8; }
  .foot { margin-top:40px; padding-top:16px; border-top:1px solid #e7e9e4; font-size:13px; color:#5a6168; }
  .foot a { margin-right:14px; }
  .post { display:block; background:#fff; border:1px solid #e7e9e4; border-radius:10px; padding:18px 20px; margin-bottom:14px; text-decoration:none; color:inherit; }
  .post:hover { border-color:#c4c8cb; }
  .post h3 { margin:0 0 6px; font-size:17px; }
  .post .d { color:#8a9098; font-size:13px; }
  .post .e { color:#5a6168; font-size:15px; margin-top:6px; }
  .cat { display:inline-block; font-size:12px; font-weight:700; color:#1e5aa8; background:#e8f0fb; border-radius:999px; padding:2px 10px; margin-bottom:8px; }
  .cats { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 22px; }
  .cats a { display:inline-block; font-size:14px; font-weight:600; color:#3c4650; background:#fff; border:1px solid #d8dbd3; border-radius:999px; padding:6px 14px; text-decoration:none; }
  .cats a.on, .cats a:hover { color:#1e5aa8; border-color:#1e5aa8; background:#eef4fd; }
  .post .cat { margin-bottom:6px; }
`;

const FOOT = `<div class="foot">
    <a href="/about.html">소개</a><a href="/contact.html">고객센터</a><a href="/blog.html">블로그</a><a href="/privacy.html">개인정보처리방침</a><a href="/terms.html">이용약관</a><a href="/refunds.html">환불·취소</a>
    <div style="margin-top:8px;">© 2027 소득세 계산기 허브 · 운영 문의: mobfas.kotra@gmail.com</div>
  </div>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmtDate = (iso) => { const [y, m, d] = iso.split('-'); return `${y}년 ${Number(m)}월 ${Number(d)}일`; };

// 카테고리 목록 (등장 순서 유지)
const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];

function head(title, desc, canonical, jsonLd) {
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '';
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} - ${SITE_NAME}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${jsonLd && jsonLd['@type'] === 'Article' ? 'article' : 'website'}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
${ld}
<style>${CSS}</style>`;
}

function page(title, desc, canonical, body, jsonLd) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head(title, desc, canonical, jsonLd)}
</head>
<body>
<div class="wrap">
  <p class="back"><a href="/">← 홈으로 돌아가기</a></p>
  ${body}
  ${FOOT}
</div>
</body>
</html>
`;
}

const catChip = (c) => (c ? `<span class="cat">${esc(c)}</span>` : '');

// index — 카테고리 필터 링크 + 전체 글 목록
const indexBody = `<h1>블로그</h1>
  <p class="lead">세금·급여 계산에 도움이 되는 실무 가이드를 연재합니다.</p>
  <div class="cats"><a href="/blog/index.html" class="on">전체</a>${categories.map((c) => `<a href="/blog/category/${encodeURIComponent(c)}.html">${esc(c)}</a>`).join('')}</div>
  ${posts.map((p) => `<a class="post" href="/blog/${p.slug}.html">${catChip(p.category)}<h3>${esc(p.title)}</h3><div class="d">${fmtDate(p.date)}</div><div class="e">${esc(p.excerpt)}</div></a>`).join('\n  ')}`;
writeFileSync(join(outDir, 'index.html'), page('블로그', '세금·급여 계산에 도움이 되는 실무 가이드 모음. 연말정산, 실수령액, 퇴직금, 실업급여, 4대보험, 연차수당, 프리랜서 세금까지.', `${SITE}/blog/index.html`, indexBody, {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `${SITE_NAME} 블로그`,
  url: `${SITE}/blog/index.html`,
  inLanguage: 'ko',
}));

// 카테고리별 목록 페이지
const catDir = join(outDir, 'category');
mkdirSync(catDir, { recursive: true });
for (const c of categories) {
  const list = posts.filter((p) => p.category === c);
  const body = `<h1>${esc(c)}</h1>
  <p class="lead">${esc(c)} 카테고리의 글 ${list.length}편입니다.</p>
  <div class="cats"><a href="/blog/index.html">전체</a>${categories.map((x) => `<a href="/blog/category/${encodeURIComponent(x)}.html"${x === c ? ' class="on"' : ''}>${esc(x)}</a>`).join('')}</div>
  ${list.map((p) => `<a class="post" href="/blog/${p.slug}.html">${catChip(p.category)}<h3>${esc(p.title)}</h3><div class="d">${fmtDate(p.date)}</div><div class="e">${esc(p.excerpt)}</div></a>`).join('\n  ')}`;
  writeFileSync(join(catDir, `${encodeURIComponent(c)}.html`), page(`${c} | 블로그`, `${c} 카테고리 글 모음 - ${SITE_NAME} 블로그`, `${SITE}/blog/category/${encodeURIComponent(c)}.html`, body));
}

// posts
for (const p of posts) {
  const url = `${SITE}/blog/${p.slug}.html`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    inLanguage: 'ko',
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    mainEntityOfPage: url,
  };
  const body = `<h1>${esc(p.title)}</h1>
  <p class="date">${fmtDate(p.date)}${p.category ? ` · ${esc(p.category)}` : ''}</p>
  <p class="lead">${esc(p.excerpt)}</p>
  ${p.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.ps.map((t) => `<p>${esc(t)}</p>`).join('\n')}`).join('\n')}
  <p class="lead" style="margin-top:24px;"><a href="/">← 계산기로 돌아가 직접 계산해보기</a></p>`;
  writeFileSync(join(outDir, `${p.slug}.html`), page(p.title, p.excerpt, url, body, jsonLd));
}

// sitemap.xml — 모든 정적 페이지 + 블로그 글/카테고리
const staticPages = ['', 'about.html', 'contact.html', 'guide.html', 'blog/index.html', 'privacy.html', 'terms.html', 'refunds.html'];
const urls = [
  ...staticPages.map((s) => ({ loc: `${SITE}/${s}`, pri: s === '' ? '1.0' : s === 'guide.html' || s === 'blog/index.html' ? '0.8' : '0.6' })),
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}.html`, pri: '0.7' })),
  ...categories.map((c) => ({ loc: `${SITE}/blog/category/${encodeURIComponent(c)}.html`, pri: '0.5' })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.pri}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap);

// llms.txt — LLM 인용/학습용 사이트 요약 (글 추가 시 자동 갱신)
const catOrder = ['연말정산', '급여·실수령', '퇴직·이직', '세금신고'];
const llmsLines = [
  '# 소득세 계산기 허브 (Tax Calculator Hub)',
  '',
  '> 한국의 세금·급여 계산을 한 곳에서 제공하는 무료 웹 서비스. 연봉·실수령액, 퇴직금, 4대보험, 연차수당, 주휴수당, 실업급여, 종합소득세 등 30여 종의 계산기를 제공하며, 세금·급여 관련 실무 가이드를 블로그로 연재한다. 토스 미니앱(앱인토스)으로도 서비스된다.',
  '',
  '## 주요 페이지',
  '',
  `- 홈(계산기 모음): ${SITE}/`,
  `- 블로그: ${SITE}/blog/`,
  `- 서비스 소개: ${SITE}/about`,
  `- 이용 가이드: ${SITE}/guide.html`,
  `- 고객센터: ${SITE}/contact.html`,
  `- 개인정보처리방침: ${SITE}/privacy.html`,
  `- 이용약관: ${SITE}/terms.html`,
  `- 환불·취소 정책: ${SITE}/refunds.html`,
  '',
];
for (const c of catOrder.filter((c) => categories.includes(c)).concat(categories.filter((c) => !catOrder.includes(c)))) {
  const list = posts.filter((p) => p.category === c);
  if (!list.length) continue;
  llmsLines.push(`### ${c}`, '');
  for (const p of list) llmsLines.push(`- ${p.title}: ${SITE}/blog/${p.slug}`);
  llmsLines.push('');
}
llmsLines.push('## 참고', '', '- 모든 계산 결과는 참고용 추정치이며, 실제 세액·급여는 공단·세무서 기준과 다를 수 있다.', '- 문의: mobfas.kotra@gmail.com', '');
writeFileSync(join(root, 'public', 'llms.txt'), llmsLines.join('\n'));

console.log(`blog pages generated: ${posts.length + 1 + categories.length} (index + ${categories.length} categories + ${posts.length} posts)`);
