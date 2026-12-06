---
name: toss-miniapp-final
description: 토스 미니앱(Apps in Toss) 마스터 스킬 — 이 프로젝트의 모든 토스 앱 작업을 이 스킬 하나로 처리한다. 새 앱 제작, 기존 앱 수정, 심사 반려 대응, 재제출, 광고 제거 IAP 추가, 블로그 발행까지. "토스 앱", "토스 미니앱", "앱인토스", "토스 심사", "반려", "광고 제거", "수익화" 관련 요청 시 이 스킬을 먼저 따른다. 컴플라이언스 체크리스트 + 등록 절차 + 수익화 + 실제 반려 사례 + 4개 앱 현황 + 검증 명령어를 모두 포함한다.
---

# 토스 미니앱 마스터 런북 (FINAL)

> 이 스킬은 `토스인앱/` 폴더의 모든 문서를 통합한 최종본이다.
> 개별 스킬(toss-app-registration, toss-miniapp-compliance, toss-adfree-iap, tossquiz-blog, lovetype-blog)은 참고용 — **이 스킬만 따라도 모든 작업이 가능**하다.

---

## 0. 이 프로젝트의 토스 앱 지도 (2026-12-06 기준)

| 앱 | 콘솔 슬러그 | appName | GitHub 리포 | 로컬 폴더 | 상태 |
|---|---|---|---|---|---|
| 내 연애 유형은? | `love-type-16` | love-type-16 | `parkgolf09-crypto/lovetype` (= zip-unleash-run) | `Downloads\zip-unleash-run` | 검토 중 20261206-5 |
| 소득세계산기 | `korean-tax-calculator` | korean-tax-calculator | `parkgolf09-crypto/tax` | `Downloads\toss-tax` | 검토 중 20261206-5 (광고제거 IAP) |
| 관상가 김내경 | `fortunefile-whisperer` | fortunefile-whisperer | `parkgolf09-crypto/facetoss` | `Downloads\toss-facetoss` | 검토 중 12/04 |
| 타로인사이트 | `tarot-insight` | tarot-insight | `parkgolf09-crypto/tarot` (메인) + `kimfaraim-crypto/unpack-execute` | `Downloads\toss-tarot-insight` | 검토 중 20261205-1 |

**헷갈리기 쉬운 것**: `korean-tax-calculator-hub-6`은 tax 리포의 **구버전 복사본** — 작업은 `toss-tax`에서만. `jariview7d`(viewjari)는 토스 앱 아님. `kimfaraim-crypto/unpack-execute`=타로인사이트 원본.

### 콘솔 URL 패턴
- 앱 목록: `https://apps-in-toss.toss.im/workspace/111217/mini-app`
- 앱별: `.../mini-app/<슬러그>/home`, `/app-build`(버전·검토), `/meta/edit`(메타), `/in-app-purchase/list`(상품), `/in-app-ads`(광고)

### 등록된 수익화 ID
| 앱 | 상품/광고 | ID |
|---|---|---|
| 연애 | IAP "연애 성격유형 검사" 비소모품 ₩4,180 | `ait.0000112917.b37906a8.fe71f3aec1.6473257185` |
| 세금 | IAP "광고 제거" 비소모품 ₩4,180 | `ait.0000112599.795abd69.23df001577.6554928452` |
| 세금 | 배너 광고그룹 | `ait.v2.live.6fcb6cff2fa8450a` |
| 세금 | 전면 광고그룹 | `ait.v2.live.38142f855f4a49be` |

### 도메인 (블로그용, 앱과 별개)
- `lovetype.tossquiz.com` ← zip-unleash-run / Cloudflare Pages `lovetype`
- `tax.tossquiz.com` ← toss-tax / Cloudflare Pages `tax` (수동 zip 배포만 가능, Git 연결 리포 push 권한 없음)

---

## 1. 절대 개념 — 토스 미니앱에 "주소"는 없다

앱 = `.ait` 파일(웹 번들 zip). 토스가 호스팅. 외부 도메인/URL 불필요.
- 딥링크: `intoss://<appName>`
- 블로그 도메인(tossquiz.com)은 검색 노출용 부가 자산 — 없어도 앱 출시 가능
- 개인정보처리방침/약관: 외부 URL 말고 **앱 내 페이지**로 충분

---

## 2. 새 앱 만들기 — 최적의 길 (순서 고정)

```
① 코드 준비 → ② 빌드 → ③ 콘솔 등록+메타 → ④ 상품/광고 ID 발급 → ⑤ 테스트 푸시 → ⑥ 검토 요청
```

### ① 코드 준비
```ts
// apps-in-toss.config.ts
export default defineConfig({
  appName: "my-app-slug",        // 콘솔 슬러그와 정확히 일치 (영문 소문자-하이픈)
  navigationBar: { withBackButton: true, withTitle: true, theme: "light" },
  webBundleDir: "dist",
});
```
- `@apps-in-toss/web-framework` 설치, `package.json`에 `"toss:build": "vite build && ait build"`
- **이 스킬 §3 컴플라이언스 체크리스트를 코드 작성 단계에서 미리 통과**시킬 것 — 나중에 고치는 게 훨씬 비쌈

### ② 빌드
```bash
npm run toss:build   # → <appName>.ait 생성
```

### ③ 콘솔 등록 + 메타
1. 콘솔 → 등록하기 → 표시 이름 + appName(슬러그) 입력
2. `meta/edit` step=0 기본 정보(이름/부제/설명/연령/이메일) → 임시저장 → 다음
3. step=1 카테고리·노출: 카테고리/로고(라이트+다크)/스크린샷/키워드/주요기능 → 임시저장 → 정책 동의 5개 체크 → 검토 요청

### ④ 수익화 ID 발급 (IAP/IAA 쓸 경우 — 코드보다 먼저!)
- 인앱 결제: 수익화 > 인앱 결제 > 등록하기 → 유형/이미지/상품명/설명/**공급가** → productId 확보 → 코드 SKU에 입력
- 인앱 광고: 수익화 > 인앱 광고 → 광고 그룹 생성 → adGroupId 확보 → 코드에 입력
- ⚠️ **상품 미등록 상태로 IAP 코드 심사 = INVALID_PRODUCT_ID = 반려**

### ⑤ 테스트 푸시 (필수!)
앱 출시 페이지 → 해당 버전 `테스트` → 멤버 선택 → 푸시 보내기 → 폰에서 실행 확인.
**안 하면 "검토 요청하기" 버튼이 비활성.** 결제 있으면 결제창까지 확인.

### ⑥ 검토 요청
버전 행 `검토 요청하기` → 출시 노트 작성(수정 내용 구체적으로) → 제출 → "검토 중" (영업일 3~7일, 이메일 통보).

---

## 3. 컴플라이언스 체크리스트 (심사 통과 필수 조건)

### 메타/로고
- [ ] 로고: 정사각형, **알파 채널 없는 RGB PNG** — 투명 배경·둥근 모서리 = 반려 (실사례). 600×600, 모서리 픽셀까지 색 채워짐 검증
- [ ] 라이트/다크 로고 둘 다 등록
- [ ] 카테고리·키워드·스크린샷(실제 화면)·주요기능·문의 이메일 전부 입력

### 네비게이션 바 (실제 반려 1순위)
- [ ] `withBackButton` 설정과 앱 내 뒤로가기 UI 충돌 없는가
- [ ] **인앱 뒤로가기 버튼 전면 금지** — `뒤로가기|ArrowLeft|navigate(-1)|history.back` 검색 0건 확인
- [ ] 모달 닫기는 X 아이콘(`aria-label="닫기"`)만. 화면 전환용 "목록으로"는 OK

### 수익화
- [ ] IAP: 콘솔 상품 등록 완료 + productId = 코드 SKU 정확히 일치
- [ ] `IAP.getProductItemList()`로 실제 가격 조회 (하드코딩 금지)
- [ ] `ITEM_ALREADY_OWNED` → 자동 해금, 미완료 주문 복구(`getPendingOrders`) 구현
- [ ] 결제 버튼 가짜 상태 금지 — 실제 IAP 연동 필수
- [ ] 환불 경로 약관/결제 페이지에 명시
- [ ] IAA: `isSupported()` 가드, 자연스러운 전환 시점에만 전면광고, 콘텐츠 가리지 않기
- [ ] 자연유입 방문자 500명 미만이면 광고 송출 불가 (정책상 광고 있어도 송출 안 됨)

### 성장/분석
- [ ] 공유: `Share.sendMessage` 네이티브 시트 우선, `Share.createLink`는 `intoss://` 필수
- [ ] 분석: `Analytics.log`로 핵심 퍼널(시작/완료/구매/공유) 이벤트
- [ ] 리뷰: `Review.request` 긍정적 순간에 1회만 + localStorage 중복 방지
- [ ] Referrer 파라미터 처리 (공유 링크 유입 추적)

### 보안/개인정보
- [ ] 토스 로그인 쓸 경우 authorizationCode는 **서버 검증 필수**
- [ ] 개인정보처리방침 페이지 실존 (수집 항목/보관/삭제/문의처)
- [ ] 만 19세 미만 서비스면 연령 게이트

### 성능
- [ ] 무거운 컴포넌트 `React.lazy` 분리, 히어로 이미지 preload
- [ ] 외부 CDN 이미지 실패 시 대체 처리

---

## 4. IAP 완전 레시피 (검증된 코드 패턴)

⚠️ `IAP.createOneTimePurchaseOrder`는 **Promise가 아니라 함수 호출 → cleanup 반환 + onEvent/onError 콜백** 방식. `getProductItemList()`는 인자 없이 `res.products` 반환. `consumeOneTimePurchaseOrder` 같은 API는 **없음**.

```ts
import { IAP } from '@apps-in-toss/web-framework';

export const SKU = '<productId>';  // 콘솔과 정확히 일치
const KEY = 'app_paid', ORDERS_KEY = 'app_paid_orders', EVENT = 'app-paid-changed';

export function isIapSupported() {
  try { return IAP.createOneTimePurchaseOrder.isSupported(); } catch { return false; }
}
export function hasPaid() {
  try { return !!localStorage.getItem(KEY); } catch { return false; }
}
export function grantPaid(orderId?: string) {
  try {
    localStorage.setItem(KEY, orderId || 'owned');
    if (orderId) {
      const o = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      if (!o.includes(orderId)) { o.push(orderId); localStorage.setItem(ORDERS_KEY, JSON.stringify(o)); }
    }
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
export function subscribePaid(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export async function purchaseProduct() {
  if (!isIapSupported()) return 'unsupported';
  return new Promise((resolve) => {
    let cleanup;
    try {
      cleanup = IAP.createOneTimePurchaseOrder({
        options: {
          sku: SKU,
          processProductGrant: async ({ orderId }) => { grantPaid(orderId); return true; },
        },
        onEvent: async (e) => { cleanup?.(); if (e.type === 'success') resolve('success'); },
        onError: (err) => {
          cleanup?.();
          const code = err?.code;
          if (code === 'ITEM_ALREADY_OWNED') { grantPaid(); resolve('success'); }
          else resolve(code === 'USER_CANCELED' ? 'cancelled' : 'failed');
        },
      });
    } catch (err) {
      const code = err?.code;
      resolve(code === 'USER_CANCELED' ? 'cancelled' : code === 'UNSUPPORTED_APP_VERSION' ? 'unsupported' : 'failed');
    }
  });
}

export async function recoverPendingOrders() {
  if (!isIapSupported() || !IAP.getPendingOrders.isSupported()) return;
  try {
    const res = await IAP.getPendingOrders();
    for (const order of res.orders || []) {
      try {
        grantPaid(order.orderId);
        if (IAP.completeProductGrant.isSupported())
          await IAP.completeProductGrant({ params: { orderId: order.orderId } });
      } catch {}
    }
  } catch {}
}
```

### 가격 규칙 (암기)
- 입력은 **공급가**, 10원 단위만. 판매가 = 공급가 × 1.1
- 가능한 가격: ₩1,100 / 2,200 / 3,300 / **4,180** (공급가 3,800) 등
- **₩4,200 등록 불가** — 사용자가 말하면 ₩4,180으로 안내
- 전략: 유틸리티 광고제거는 저가(1,100~2,200)가 유리, 콘텐츠 결과공개는 3,300~4,180 가능

### 광고 제거 IAP 패턴 (세금앱 검증 완료)
1. 콘솔에 "광고 제거" 비소모품 등록 (설명에 "광고 없이 이용" 명시)
2. `utils/ads.ts` 모든 광고 함수에 `hasAdFree()` 가드:
   ```ts
   attachHomeBanner: if (!target || !isInTossApp() || hasAdFree()) return null;
   showInterstitialOnExit: if (!isInTossApp() || hasAdFree() || ...) return;
   ```
3. App 루트: 배너 handle을 ref에 저장 → `subscribePaid` 콜백에서 `destroy()` + 배너 컨테이너 조건부 렌더
4. 푸터에 "광고 없이 보기" 버튼 (토스앱 + 미구매시에만) → 구매 모달
5. 모달 카피: "당신의 커피 한 잔으로 서버를 운영합니다" + "1회 결제로 영구 적용 · 토스 앱 주문내역에서 환불 가능"
6. 앱 시작 시 `recoverPendingOrders()` 호출

---

## 5. 광고(IAA) 레시피

```ts
import { TossAds, loadFullScreenAd, showFullScreenAd } from "@apps-in-toss/web-framework";

export const AD_GROUP_BANNER = 'ait.v2.live.xxx';       // 콘솔 인앱 광고에서 발급
export const AD_GROUP_INTERSTITIAL = 'ait.v2.live.xxx';

TossAds.initialize({ callbacks: { onInitialized: ..., onInitializationFailed: ... } });
TossAds.attachBanner(AD_GROUP_BANNER, targetEl, { theme: "light", callbacks: {...} }); // → { destroy } 반환
loadFullScreenAd({ options: { adGroupId }, onEvent, onError });   // 프리로드
showFullScreenAd({ options: { adGroupId }, onEvent, onError });   // 노출 (세션당 1회 제한 권장)
```
- 모든 호출에 `isInTossApp()` + `isSupported()` 가드 필수
- 배너는 `minHeight` 확보한 div에 attach, 컴포넌트 언마운트 시 `destroy()`

---

## 6. 성장 API 레시피

```ts
import { Share, Analytics, Review } from "@apps-in-toss/web-framework";

await Share.sendMessage({ message: "공유 텍스트" });                    // 네이티브 공유 시트
const link = await Share.createLink({ path: "intoss://<appName>", ogImageUrl });

Analytics.log({ log_name: "test_complete", log_type: "event", params: {...} });
Analytics.screen("result_screen");

if (Review.request.isSupported()) await Review.request();   // 긍정적 순간에 1회만
```

---

## 7. 반려 대응 절차 (실전)

1. 콘솔 `앱 출시` → 버전 행 `반려 사유` 버튼 → 사유 확인 ("AI가 함께 검토했어요" + 구체 사유)
2. **번들 + 메타 둘 다 수정 지시가 대부분** — 메타만 고치고 번들 방치 금지
3. 코드 수정 → `npm run toss:build` → `.ait` 재빌드 → 콘솔 버전 등록 → 업로드 → 빌드 완료 대기(최대 10분)
4. 테스트 푸시 재발송 → 폰 확인
5. 메타 수정(로고 등) → 임시저장 → 정책 동의 체크 → 검토 요청
6. "검토 중" 상태에서는 메타/번들 수정 불가 — 반려/취소 후에만 편집 가능

### 실제 반려 사유 → 해결 (이 프로젝트 확정 사례)

| 앱 | 반려 사유 원문 | 원인 | 해결 |
|---|---|---|---|
| 내 연애 유형은? | "앱 로고: 배경 모서리가 둥근 형태일 수 있어 확인이 필요해요." | 투명 PNG + 둥근 모서리 | 알파 없는 RGB 600×600 꽉 찬 배경 PNG (모서리 픽셀 검증) |
| 소득세계산기 | "내비게이션 바의 뒤로가기 버튼과 미니앱 자체 헤더 및 뒤로가기 버튼이 함께 노출돼요. 중복된 버튼을 제거해 주세요." | CalculatorModal "← 뒤로가기" + 네이티브 네비바 중복 | 인앱 뒤로가기 제거 → X 닫기(aria-label="닫기") |

### 기타 주의 (반려는 아니지만 제출 불가/리스크)
- 테스트 푸시 미실시 → 검토 요청 버튼 비활성
- 결제 버튼 가짜 상태 → 반려
- 개인정보처리방침 링크만 있고 페이지 없음 → 리스크
- 다크모드 로고 비워두기 → 제출 단계 문제 가능

---

## 8. 제출 전 최종 점검 (검토 요청 직전)

- [ ] `npx tsc --noEmit` — 신규 파일 에러 0
- [ ] `npm run toss:build` 성공, `.ait` 최신 코드 포함 확인
- [ ] 콘솔에 `.ait` 업로드 → 빌드 완료 → 상태 "검토 필요"
- [ ] 테스트 푸시 발송 → 폰에서 앱 실행 + 결제창(있으면) 확인
- [ ] 메타 전부 입력 상태 (로고 라이트/다크, 스크린샷, 키워드)
- [ ] 인앱 상품 있으면 productId = 코드 SKU 일치 + 상품 상태 ACTIVE/APPROVED
- [ ] 검토 요청 → 출시 노트 작성 → 정책 동의 체크박스 모두 체크 → 제출
- [ ] "검토 중이에요. 결과는 영업일 기준 3~7일 내 이메일" 문구 확인

---

## 9. 브라우저 자동화 팁 (콘솔 작업)

- **ELDO(cab)는 불안정** — chrome이 1초 만에 exit, daemon 크래시. 쓰지 말 것
- **ego-browser 사용**: `ego-browser nodejs < script.mjs` (Bash heredoc 가능)
- 콘솔 로그인 세션은 ego-lite 프로필에 있음
- 파일 업로드: `page.setInputFiles('input[type="file"]', ["C:/forward/slash/path/file.ait"])` — **forward slash 필수**
- 콤보박스/커스텀 UI는 `page.evaluate`로 텍스트 매칭 클릭이 빠름
- "버전 등록하기" 클릭 → dialog의 file input에 .ait 업로드 → memo input[name='memo'] → "등록하기"
- 빌드 중 → "검토 필요" 전환까지 폴링 (최대 10분)

---

## 10. 검증 명령어 / 유틸

```bash
npx tsc --noEmit          # 타입체크 (기존 에러는 무시, 신규 에러만 확인)
npm run toss:build        # vite build + ait build → *.ait
npm run build             # 일반 웹 빌드 (dist/)
```

- 빌드 산출물 `*.ait`를 콘솔 `앱 출시 > 버전 등록하기`에 업로드
- 로고 검증: PIL로 모서리 픽셀 확인 (알파 채널 없음 + 모서리 색 채워짐)

---

## 11. 참고 파일 위치

| 문서 | 경로 |
|---|---|
| 이 스킬 (마스터) | `Downloads\토스인앱\skills\toss-miniapp-final\SKILL.md` |
| 앱 인벤토리 전체 | `Downloads\토스인앱\toss-apps-inventory.md` |
| 등록 절차 상세 | `토스인앱\skills\toss-app-registration\SKILL.md` |
| 컴플라이언스 상세 | `토스인앱\skills\toss-miniapp-compliance\SKILL.md` |
| 광고제거 IAP 상세 | `토스인앱\skills\toss-adfree-iap\SKILL.md` |
| 세금앱 블로그 | `토스인앱\skills\tossquiz-blog-SKILL.md` |
| 연애앱 블로그 | `토스인앱\skills\lovetype-blog-SKILL.md` |
| 프로젝트 루트 | `Downloads\토스인앱\` |

**GitHub 토큰**: parkgolf09-crypto → `ghp_...T1eo6lU`, kimfaraim-crypto → `ghp_...TtTtgR` (사용자 제공, git push URL에 사용)
