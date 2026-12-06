---
name: toss-adfree-iap
description: 토스 미니앱 "광고 없이 보기" 인앱 결제(광고 제거 비소모품) 구현·등록·제출 런북. 사용자가 "광고 제거", "광고 없이 보기", "후원/커피 한 잔", "수익화", "광고 수익"이라고 하면 이 스킬을 따른다. 콘솔 상품 등록 → 코드(SKU·광고 게이트·구매 모달) → .ait 빌드 → 검토 재제출까지의 전체 경로와, 실제로 겪은 가격 규칙·API 주의점을 담고 있다.
---

# 토스 미니앱 광고 제거 인앱 결제 (Ad-Free IAP) 런북

광고 수익이 있는 유틸리티/콘텐츠 앱에 "광고 없이 보기" 유료 옵션을 추가하는 표준 패턴.
실제 적용 사례: 소득세계산기(korean-tax-calculator) — 2026-12-06, 버전 20261206-5 검토 제출.

## 1. 가격 규칙 (반드시 지킬 것)

- 콘솔 `인앱 결제` 등록 시 입력하는 것은 **공급가**이고, **10원 단위**만 가능
- 판매가 = 공급가 × 1.1 (VAT 10% 자동 합산)
- 따라서 판매가는 `공급가 × 1.1` 형태만 가능:
  - 공급가 1,000 → ₩1,100 / 2,000 → ₩2,200 / 3,000 → ₩3,300 / 3,800 → **₩4,180**
- **₩4,200 같은 가격은 등록 불가** (3,818.18원 공급가가 필요해서). 사용자가 "4,200원"이라 하면 가장 가까운 ₩4,180으로 안내
- 가격 전략: 광고 제거는 소수 헤비유저의 후원 성격 → 저가(₩1,100~2,200)가 총수익에 유리한 경우가 많음. 콘텐츠형(연애 테스트 등)은 ₩3,300~4,180도 가능

## 2. 콘솔 상품 등록 순서

1. 콘솔 → 해당 앱 → 좌측 **수익화 > 인앱 결제** → `인앱 상품` 탭 → **등록하기**
2. 상품 유형: **비소모품** 선택 (1회 구매로 영구 적용 — "광고 제거"가 비소모품 예시로 공식 안내됨)
3. 상품 이미지: 1024×1024 PNG (정사각형, 모서리까지 채운 배경)
4. 상품명: "광고 제거" (30자 이내, 기능을 명확히)
5. 설명: "광고 없이 모든 ~를 이용하세요. 1회 구매로 영구 적용됩니다."
6. 공급가 입력 → 판매가 자동 표시 확인 (예: 3800 → 4,180원)
7. 노출 여부 체크 + 하단 확인 체크박스 → 등록하기
8. 등록 후 목록 행 클릭 → URL의 `inAppProductId` 파라미터가 **productId** (예: `ait.0000112599.795abd69.23df001577.6554928452`)

## 3. 코드 구현 패턴 (검증된 버전)

### `utils/iap.ts` — purchase 래퍼

반드시 `@apps-in-toss/web-framework`의 `IAP`를 **콜백/구독 방식**으로 사용:

```ts
import { IAP } from '@apps-in-toss/web-framework';

export const AD_FREE_SKU = '<콘솔 productId>'; // 반드시 일치 — 불일치 시 INVALID_PRODUCT_ID

// isSupported 가드
IAP.createOneTimePurchaseOrder.isSupported()

// 구매 — 이 패턴 그대로 사용 (Promise 래핑 + cleanup 필수)
cleanup = IAP.createOneTimePurchaseOrder({
  options: {
    sku: AD_FREE_SKU,
    processProductGrant: async ({ orderId }) => {
      grantAdFree(orderId);   // localStorage에 저장 + 커스텀 이벤트 발생
      return true;
    },
  },
  onEvent: async (event) => {
    cleanup?.();
    if (event.type === 'success') resolve('success');
  },
  onError: (error) => {
    cleanup?.();
    const code = (error as { code?: string })?.code;
    if (code === 'ITEM_ALREADY_OWNED') { grantAdFree(); resolve('success'); }
    else resolve(code === 'USER_CANCELED' ? 'cancelled' : 'failed');
  },
});
```

주의: `IAP.getProductItemList()`는 `res.products` 배열 반환 (인자 없음). `createOneTimePurchaseOrder`는 Promise가 아니라 **함수 호출 → cleanup 반환 + onEvent/onError 콜백** 방식. `consumeOneTimePurchaseOrder` 같은 API는 없음.

### `utils/ads.ts` — 광고 게이트

모든 광고 진입점에 `hasAdFree()` 체크 추가:

```ts
import { hasAdFree } from './iap';

attachHomeBanner:  if (!target || !isInTossApp() || hasAdFree()) return null;
preloadInterstitial: if (!isInTossApp() || hasAdFree() || ...) return false;
showInterstitialOnExit: if (!isInTossApp() || hasAdFree() || ...) return;
```

### App 루트 — 상태 구독 + 배너 해제

```ts
const bannerHandleRef = useRef<{ destroy?: () => void } | null>(null);

// 마운트 시: 광고 초기화 + 배너 부착 (hasAdFree면 스킵)
useEffect(() => {
  if (!isInTossApp()) return;
  initTossAds();
  if (hasAdFree()) return;
  preloadInterstitial();
  bannerHandleRef.current = attachHomeBanner(bannerRef.current);
  return () => bannerHandleRef.current?.destroy?.();
}, []);

// 구매 완료 시 배너 즉시 제거
useEffect(() => {
  recoverAdFreeOrders();
  return subscribeAdFree(() => {
    setAdFree(true);
    bannerHandleRef.current?.destroy?.();
    bannerHandleRef.current = null;
  });
}, []);
```

배너 컨테이너도 `{isInTossApp() && !adFree && <div ref={bannerRef} .../>}`로 감싸서 빈 공간 제거.

### UI — 푸터 링크 + 구매 모달

- 토스 앱에서만 노출: `isInTossApp() && !adFree && isAdFreeSupported()` 일 때 푸터에 "광고 없이 보기" 버튼
- 구매 후에는 "광고 제거됨" 표시로 교체
- 모달 카피 예시 (정책상 문제없는 후원성 표현):
  - "광고 없이 보기"
  - "모든 계산기를 광고 없이 깔끔하게 이용하세요. 당신의 커피 한 잔으로 서버를 운영합니다."
  - 버튼: "광고 제거 구매하기 · ₩4,180"
  - 하단: "1회 결제로 영구 적용 · 언제든 토스 앱 주문내역에서 환불 가능"
- 카피 주의: 상품명/설명에는 "광고 제거/광고 없이 이용"을 명확히 — "후원"만 쓰면 실제 상품 내용과 불일치로 오해 소지

## 4. 미완료 주문 복구 (필수)

```ts
export async function recoverAdFreeOrders() {
  if (!isAdFreeSupported() || hasAdFree() || !IAP.getPendingOrders.isSupported()) return;
  const res = await IAP.getPendingOrders();
  for (const order of res.orders || []) {
    grantAdFree(order.orderId);
    if (IAP.completeProductGrant.isSupported()) {
      await IAP.completeProductGrant({ params: { orderId: order.orderId } });
    }
  }
}
```

앱 시작 시 1회 호출 — 결제 후 앱이 꺼져도 다음 실행 때 해금됨.

## 5. 제출 절차

1. `npx tsc --noEmit` (신규 파일 에러 0 확인 — 기존 에러는 무시 가능)
2. `npm run toss:build` → `*.ait` 생성
3. 콘솔 `앱 출시` → 버전 등록하기 → .ait 업로드 → 메모 입력 → 등록
4. 빌드 완료(최대 10분) 후 **테스트 푸시 발송** (미실시 시 검토 요청 불가)
5. 폰에서 "광고 없이 보기" → 결제창(테스트 모드, 실청구 없음) → 광고 사라지는지 확인 권장
6. 검토 요청하기 → 출시 노트 작성 → 제출 → "검토 중" (영업일 3~7일)

## 6. 주의사항 / 반려 리스크

- 상품 productId 미등록 상태로 IAP 코드만 심사 → `INVALID_PRODUCT_ID` 구매 실패 = 반려 위험. **반드시 콘솔 상품 먼저 등록**
- 광고 게이트를 `hasAdFree()`가 아니라 다른 조건으로 우회하면 안 됨 — 결제자에게 광고 노출 시 환불/불만 사유
- 결제 버튼 가짜 상태(alert "준비 중" 등) 두면 반려 — 실제 IAP 연동 필수
- 비소모품은 기기/계정 기준 1회 구매 — 이미 구매한 유저가 재구매 시도하면 `ITEM_ALREADY_OWNED` → 자동 해금 처리 필수
- 수수료: 현재 프로모션으로 0% (VAT 별도), 추후 변동 가능 — 콘솔 상품 등록 화면에 표시됨
