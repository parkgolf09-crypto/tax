import { defineConfig } from "@apps-in-toss/web-framework/config";

/**
 * 앱인토스(Apps in Toss) 미니앱 설정
 * appName은 콘솔(developers-apps-in-toss.toss.im)에서 등록한 앱 이름과 반드시 동일해야 합니다.
 */
export default defineConfig({
  appName: "korean-tax-calculator",
  navigationBar: {
    withBackButton: true,
    withTitle: true,
    theme: "light",
  },
  webView: {
    pullToRefreshEnabled: false,
    overScrollMode: "never",
  },
  // 계산 결과 공유 시 클립보드 쓰기 권한
  permissions: [{ name: "clipboard", access: "write" }],
  webBundleDir: "dist",
});
