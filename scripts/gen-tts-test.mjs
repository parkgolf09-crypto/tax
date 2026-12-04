// Gemini TTS 응답 디버그 — mimeType 확인 + 여러 프롬프트 방식 비교
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.TTS_MODEL ?? "gemini-2.5-flash-preview-tts";
const TEXT = process.env.TTS_TEXT ?? "연봉 5천 적었는데 실수령은 얼마? 바로 계산해 봐요.";

const variants = {
  A_textonly: TEXT,
  B_korean_style: `다음 문장을 부드럽고 차분한 목소리로 읽어 주세요: "${TEXT}"`,
  C_english_style: `Read this in a gentle, calm Korean female voice: "${TEXT}"`,
};

for (const [name, prompt] of Object.entries(variants)) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-goog-api-key": API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.TTS_VOICE ?? "Kore" } } },
      },
    }),
  });
  const json = await res.json();
  const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) { console.log(name, "FAIL", JSON.stringify(json).slice(0, 200)); continue; }
  const mime = part.inlineData.mimeType;
  const raw = Buffer.from(part.inlineData.data, "base64");
  writeFileSync(`C:/Users/김태광/AppData/Local/Temp/tts-${name}.raw`, raw);
  console.log(name, "mime:", mime, "bytes:", raw.length);
  const isPcm = /L16|pcm/i.test(mime);
  const wavPath = `C:/Users/김태광/AppData/Local/Temp/tts-${name}.wav`;
  if (isPcm) {
    const hdr = Buffer.alloc(44);
    hdr.write("RIFF", 0); hdr.writeUInt32LE(36 + raw.length, 4); hdr.write("WAVE", 8);
    hdr.write("fmt ", 12); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20);
    hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(24000, 24); hdr.writeUInt32LE(48000, 28);
    hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34);
    hdr.write("data", 36); hdr.writeUInt32LE(raw.length, 40);
    writeFileSync(wavPath, Buffer.concat([hdr, raw]));
  } else {
    writeFileSync(wavPath, raw);
  }
  try {
    const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wavPath]).toString().trim();
    console.log(name, "duration:", dur, "s");
  } catch (e) { console.log(name, "ffprobe fail", String(e.message).slice(0, 120)); }
}
