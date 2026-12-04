// Gemini TTS 훅 멘트 오디오 생성 스크립트
// 사용: GEMINI_API_KEY=... node scripts/gen-tts-hooks.mjs [--only id1,id2] [--force] [--voice Kore]
// Gemini는 audio/L16 PCM(24kHz mono s16le) 또는 wav를 반환 — 둘 다 처리한다.
import { writeFileSync, mkdirSync, existsSync, readFileSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "public", "audio");
const MANIFEST = join(ROOT, "tts-hooks.json");

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : dflt;
};
const MODEL = opt("model", "gemini-2.5-flash-preview-tts");
const VOICE = opt("voice", "Kore");
const ONLY = opt("only", null)?.split(",") ?? null;
const FORCE = args.includes("--force");
const API_KEY = process.env.GEMINI_API_KEY ?? "";

// 훅 멘트 — 인사말·사족 없이 고민/공감/실검색 키워드 중심
const HOOKS = [
  ["app-title", "소득세 계산기 허브", "연말정산 환급금, 솔직히 얼마인지 모르시죠?"],
  ["earned-income", "근로소득세", "월급에서 떼이는 세금, 연말에 돌려받을 수 있어요."],
  ["insurance", "4대보험", "내 월급에서 빠지는 4대보험, 정확히 얼마인지 아세요?"],
  ["corporate", "법인세", "법인 운영 중인데 법인세 계산, 감이 안 오시죠?"],
  ["comprehensive-income", "종합소득세", "프리랜서라면 5월 종합소득세 신고, 놓치기 쉬워요."],
  ["comprehensive-income-surtax", "종합소득세 가산세", "신고 기한 놓쳐서 가산세 물기 전에 확인해 보세요."],
  ["stock-transfer", "주식 양도소득세", "해외주식 팔아서 번 돈, 세금은 따로 계산해야 해요."],
  ["capital-gains", "양도소득세", "부동산 팔 때 양도소득세, 미리 계산해 두면 좋아요."],
  ["severance-income-tax", "퇴직소득세", "퇴직금에서 세금 얼마나 빠지는지, 미리 알아두세요."],
  ["pension-income", "연금소득세", "연금 수령할 때 세금, 예상보다 복잡해요."],
  ["financial-income", "금융소득 종합과세", "이자·배당 합쳐서 2천만 원 넘으면 종합과세예요."],
  ["interest-income", "이자소득세", "예금 이자에 붙는 15.4%, 실제 수령액은 다릅니다."],
  ["dividend-income", "배당소득세", "배당금 받을 때 세금, 생각보다 높아요."],
  ["business-income", "사업소득세", "1인 사업자라면 사업소득세 계산이 필수예요."],
  ["other-income", "기타소득세", "강연료·원고료 같은 기타소득, 세금 처리가 달라요."],
  ["daily-worker", "일용직소득세", "일용직으로 일하면 원천징수, 돌려받을 수 있어요."],
  ["industry-code", "업종코드 조회", "사업자등록할 때 업종코드, 뭘로 해야 할지 막막하죠?"],
  ["health-insurance", "지역가입자 건강보험료", "지역가입자 건강보험료, 소득 따라 달라져요."],
  ["salary-calculation", "연봉 계산기", "연봉 5천 적었는데 실수령은 얼마? 바로 계산해 봐요."],
  ["monthly-wage", "월급 계산기", "이번 달 월급 실수령액, 정확히 얼마인지 확인해 보세요."],
  ["hourly-wage", "시급 계산기", "시급 얼마가 적정한지, 월급으로 환산해 보면 달라요."],
  ["salary-converter", "연봉/시급 변환", "연봉과 시급, 서로 어떻게 환산되는지 궁금하죠?"],
  ["labor-calculation", "통상임금 계산기", "통상임금이 뭔지 몰라도, 계산은 정확하게."],
  ["average-wage", "평균임금 계산기", "퇴직금·휴업수당의 기준이 되는 평균임금, 계산해 보세요."],
  ["severance-pay-calc", "퇴직금 계산기", "1년 다니면 퇴직금 얼마 나올까? 바로 계산해 봐요."],
  ["unemployment-benefits", "실업급여 계산기", "실직하면 실업급여 얼마나 받을 수 있을까요?"],
  ["shutdown-allowance", "휴업수당 계산기", "회사 사정으로 쉬게 되면 휴업수당 받을 수 있어요."],
  ["dismissal-notice-allowance", "해고예고수당 계산기", "해고 예고 없이 잘리면 해고예고수당이 있어요."],
  ["annual-leave", "연차 계산기", "연차 며칠 쓸 수 있는지, 정확히 계산해 봐요."],
  ["annual-leave-allowance", "연차수당 계산기", "못 쓴 연차, 수당으로 받을 수 있어요."],
  ["weekly-holiday-allowance", "주휴수당 계산기", "주휴수당, 제대로 받고 계신가요? 계산해 보세요."],
  ["maternity-leave", "출산휴가급여 계산기", "출산휴가 급여, 얼마나 받을 수 있을까요?"],
  ["parental-leave", "육아휴직급여 계산기", "육아휴직 급여, 최대 얼마나 나올까요?"],
];

if (!API_KEY) {
  console.error("GEMINI_API_KEY 환경변수가 필요합니다.");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });

// PCM(L16 24kHz s16le mono) → WAV 헤더 씌우기
function pcmToWav(pcm, rate = 24000) {
  const hdr = Buffer.alloc(44);
  hdr.write("RIFF", 0);
  hdr.writeUInt32LE(36 + pcm.length, 4);
  hdr.write("WAVE", 8);
  hdr.write("fmt ", 12);
  hdr.writeUInt32LE(16, 16);
  hdr.writeUInt16LE(1, 20);          // PCM
  hdr.writeUInt16LE(1, 22);          // mono
  hdr.writeUInt32LE(rate, 24);
  hdr.writeUInt32LE(rate * 2, 28);   // byte rate
  hdr.writeUInt16LE(2, 32);          // block align
  hdr.writeUInt16LE(16, 34);         // bits
  hdr.write("data", 36);
  hdr.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([hdr, pcm]);
}

const manifest = {};
const targets = HOOKS.filter(([id]) => !ONLY || ONLY.includes(id));

for (const [id, title, text] of targets) {
  const outMp3 = join(OUT_DIR, `hook-${id}.mp3`);
  const outWav = join(OUT_DIR, `hook-${id}.wav`);
  if (existsSync(outMp3) && !FORCE) {
    console.log(`[skip] ${id} (이미 존재)`);
    manifest[id] = { title, text, file: `hook-${id}.mp3` };
    continue;
  }
  const body = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
    },
  };
  let json = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-goog-api-key": API_KEY },
        body: JSON.stringify(body),
      }
    );
    json = await res.json();
    if (json.error?.code !== 429) break;
    const wait = 15000 * (attempt + 1); // 15s, 30s, 45s 백오프
    console.log(`[429] ${id} — ${wait / 1000}s 후 재시도 (${attempt + 1}/3)`);
    await new Promise((r) => setTimeout(r, wait));
  }
  const part = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) {
    console.error(`[fail] ${id}:`, JSON.stringify(json).slice(0, 300));
    continue;
  }
  const mime = part.inlineData.mimeType ?? "";
  const raw = Buffer.from(part.inlineData.data, "base64");
  // PCM이면 WAV 헤더를 씌우고, 이미 wav면 그대로 사용
  const wavBuf = /wav/i.test(mime) ? raw : pcmToWav(raw);
  writeFileSync(outWav, wavBuf);
  try {
    execFileSync("ffmpeg", ["-y", "-i", outWav, "-codec:a", "libmp3lame", "-q:a", "4", outMp3], { stdio: "pipe" });
  } catch (e) {
    console.error(`[ffmpeg fail] ${id}:`, String(e.stderr ?? e.message).slice(0, 200));
    try { unlinkSync(outWav); } catch {}
    continue;
  }
  try { unlinkSync(outWav); } catch {}
  const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", outMp3]).toString().trim();
  console.log(`[ok] ${id} → hook-${id}.mp3 (${dur}s)`);
  manifest[id] = { title, text, file: `hook-${id}.mp3`, duration: Number(dur) };
  await new Promise((r) => setTimeout(r, 3000)); // 레이트리밋 여유
}

// 기존 매니페스트에 새 항목 병합
let prev = {};
try { prev = JSON.parse(readFileSync(MANIFEST, "utf8")); } catch {}
writeFileSync(MANIFEST, JSON.stringify({ ...prev, ...manifest }, null, 2) + "\n");
console.log(`완료: ${Object.keys(manifest).length}개, 매니페스트 ${MANIFEST}`);
