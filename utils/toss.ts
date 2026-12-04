import { Clipboard, Environment, Share } from "@apps-in-toss/web-framework";

/**
 * 현재 앱이 토스 앱(또는 샌드박스) 안에서 실행 중인지 판별한다.
 * 일반 브라우저/Vite dev 환경에서는 false를 반환한다.
 */
export function isInTossApp(): boolean {
  try {
    const env = Environment?.environment;
    return env === "toss" || env === "sandbox";
  } catch {
    return false;
  }
}

/** 토스 네이티브 공유 시트를 연다. 앱 밖에서는 false를 반환해 호출측이 폴백하게 한다. */
export async function tossShareMessage(message: string): Promise<boolean> {
  if (!isInTossApp()) return false;
  try {
    await Share.sendMessage({ message });
    return true;
  } catch {
    return false;
  }
}

/** 토스 클립보드에 텍스트를 복사한다. 앱 밖에서는 false를 반환한다. */
export async function tossCopyText(text: string): Promise<boolean> {
  if (!isInTossApp()) return false;
  try {
    await Clipboard.setText(text);
    return true;
  } catch {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
}
