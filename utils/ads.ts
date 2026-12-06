import { TossAds, loadFullScreenAd, showFullScreenAd } from "@apps-in-toss/web-framework";
import { isInTossApp } from "./toss";
import { hasAdFree } from "./iap";

/**
 * 앱인토스 인앱 광고 (콘솔 > 수익화 > 인앱 광고 에서 발급된 광고 그룹 ID)
 * - 배너: 홈_배너광고
 * - 전면형: 계산완료_전면광고
 * 토스 앱 밖(일반 브라우저)에서는 모든 함수가 no-op 이다.
 */
export const AD_GROUP_BANNER = "ait.v2.live.6fcb6cff2fa8450a";
export const AD_GROUP_INTERSTITIAL = "ait.v2.live.38142f855f4a49be";

let adsInitialized = false;

/** 앱 최상위에서 한 번 호출. 토스 앱 + SDK 지원 환경에서만 초기화한다. */
export function initTossAds(): void {
  if (adsInitialized || !isInTossApp()) return;
  if (!TossAds.initialize.isSupported()) return;
  adsInitialized = true;
  TossAds.initialize({
    callbacks: {
      onInitialized: () => console.log("[ads] TossAds initialized"),
      onInitializationFailed: (e) => console.warn("[ads] init failed", e),
    },
  });
}

/** 홈 화면 하단 배너를 부착한다. 지원하지 않으면 null을 반환한다. */
export function attachHomeBanner(target: HTMLElement | null) {
  if (!target || !isInTossApp() || hasAdFree()) return null;
  if (!TossAds.attachBanner.isSupported()) return null;
  return TossAds.attachBanner(AD_GROUP_BANNER, target, {
    theme: "light",
    callbacks: {
      onAdFailedToRender: (e) => console.warn("[ads] banner render failed", e.error),
      onNoFill: () => console.log("[ads] banner no fill"),
    },
  });
}

const INTERSTITIAL_SESSION_KEY = "taxhub-interstitial-shown";
let interstitialLoaded = false;

function canShowInterstitial(): boolean {
  try {
    return !sessionStorage.getItem(INTERSTITIAL_SESSION_KEY);
  } catch {
    return true;
  }
}

function markInterstitialShown() {
  try {
    sessionStorage.setItem(INTERSTITIAL_SESSION_KEY, "1");
  } catch {}
}

/** 전면 광고를 미리 로드한다. 지원하지 않으면 false. */
export function preloadInterstitial(): boolean {
  if (!isInTossApp() || hasAdFree() || !loadFullScreenAd.isSupported() || !canShowInterstitial()) return false;
  if (interstitialLoaded) return true;
  interstitialLoaded = true;
  loadFullScreenAd({
    options: { adGroupId: AD_GROUP_INTERSTITIAL },
    onEvent: (e) => {
      if (e.type === "loaded") console.log("[ads] interstitial loaded");
    },
    onError: (e) => {
      interstitialLoaded = false;
      console.warn("[ads] interstitial load failed", e);
    },
  });
  return true;
}

/**
 * 계산기 화면을 닫고 홈으로 돌아가는 자연스러운 전환 지점에서 호출.
 * 세션당 1회만 노출한다.
 */
export function showInterstitialOnExit(): void {
  if (!isInTossApp() || hasAdFree() || !showFullScreenAd.isSupported()) return;
  if (!canShowInterstitial()) return;
  markInterstitialShown();
  interstitialLoaded = false;
  showFullScreenAd({
    options: { adGroupId: AD_GROUP_INTERSTITIAL },
    onEvent: (e) => {
      console.log("[ads] interstitial event", e.type);
      if (e.type === "dismissed" || e.type === "failedToShow") {
        preloadInterstitial();
      }
    },
    onError: (e) => {
      console.warn("[ads] interstitial show failed", e);
      preloadInterstitial();
    },
  });
  // 다음 전환을 위해 다시 프리로드
  setTimeout(preloadInterstitial, 1500);
}
