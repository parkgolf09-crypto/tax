// content/blogPosts.json → public/blog/ 정적 페이지 생성
// 사용: node scripts/gen-blog-pages.mjs  (블로그 글 추가/수정 후 실행)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const posts = JSON.parse(readFileSync(join(root, 'content/blogPosts.json'), 'utf8'));
const outDir = join(root, 'public', 'blog');
mkdirSync(outDir, { recursive: true });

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
`;

const FOOT = `<div class="foot">
    <a href="/about.html">소개</a><a href="/contact.html">고객센터</a><a href="/blog.html">블로그</a><a href="/privacy.html">개인정보처리방침</a><a href="/terms.html">이용약관</a><a href="/refunds.html">환불·취소</a>
    <div style="margin-top:8px;">© 2027 소득세 계산기 허브 · 운영 문의: mobfas.kotra@gmail.com</div>
  </div>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmtDate = (iso) => { const [y, m, d] = iso.split('-'); return `${y}년 ${Number(m)}월 ${Number(d)}일`; };

function page(title, body) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} - 소득세 계산기 허브</title>
<style>${CSS}</style>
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

// index
const indexBody = `<h1>블로그</h1>
  <p class="lead">세금·급여 계산에 도움이 되는 실무 가이드를 연재합니다.</p>
  ${posts.map((p) => `<a class="post" href="/blog/${p.slug}.html"><h3>${esc(p.title)}</h3><div class="d">${fmtDate(p.date)}</div><div class="e">${esc(p.excerpt)}</div></a>`).join('\n  ')}`;
writeFileSync(join(outDir, 'index.html'), page('블로그', indexBody));

// posts
for (const p of posts) {
  const body = `<h1>${esc(p.title)}</h1>
  <p class="date">${fmtDate(p.date)}</p>
  <p class="lead">${esc(p.excerpt)}</p>
  ${p.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.ps.map((t) => `<p>${esc(t)}</p>`).join('\n')}`).join('\n')}
  <p class="lead" style="margin-top:24px;"><a href="/">← 계산기로 돌아가 직접 계산해보기</a></p>`;
  writeFileSync(join(outDir, `${p.slug}.html`), page(p.title, body));
}

console.log(`blog pages generated: ${posts.length + 1} (index + ${posts.length} posts)`);
