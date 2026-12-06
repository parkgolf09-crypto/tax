import { IAP } from '@apps-in-toss/web-framework';
import { isInTossApp } from './toss';

/**
 * 광고 제거(광고 프리) 비소모품 인앱 상품.
 * 콘솔 > 수익화 > 인앱 결제 에 등록된 productId 와 반드시 일치해야 한다.
 * 상품 미등록 상태로 구매를 호출하면 INVALID_PRODUCT_ID 가 발생한다.
 */
export const AD_FREE_SKU = 'ait.0000112599.795abd69.23df001577.6554928452';
const AD_FREE_KEY = 'tax_ad_free';
const AD_FREE_ORDERS_KEY = 'tax_ad_free_orders';
const AD_FREE_EVENT = 'tax-adfree-changed';

export function isAdFreeSupported(): boolean {
  if (!isInTossApp()) return false;
  try {
    return IAP.createOneTimePurchaseOrder.isSupported();
  } catch {
    return false;
  }
}

export function hasAdFree(): boolean {
  try {
    return !!localStorage.getItem(AD_FREE_KEY);
  } catch {
    return false;
  }
}

export function grantAdFree(orderId?: string): void {
  try {
    localStorage.setItem(AD_FREE_KEY, orderId || 'owned');
    if (orderId) {
      const orders = JSON.parse(localStorage.getItem(AD_FREE_ORDERS_KEY) || '[]');
      if (!orders.includes(orderId)) {
        orders.push(orderId);
        localStorage.setItem(AD_FREE_ORDERS_KEY, JSON.stringify(orders));
      }
    }
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(AD_FREE_EVENT));
}

export function subscribeAdFree(cb: () => void): () => void {
  window.addEventListener(AD_FREE_EVENT, cb);
  return () => window.removeEventListener(AD_FREE_EVENT, cb);
}

export type AdFreePurchaseResult = 'success' | 'cancelled' | 'failed' | 'unsupported';

export async function purchaseAdFree(): Promise<AdFreePurchaseResult> {
  if (!isAdFreeSupported()) return 'unsupported';
  return new Promise((resolve) => {
    let cleanup: (() => void) | undefined;
    try {
      cleanup = IAP.createOneTimePurchaseOrder({
        options: {
          sku: AD_FREE_SKU,
          processProductGrant: async ({ orderId }) => {
            grantAdFree(orderId);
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
          if (code === 'ITEM_ALREADY_OWNED') {
            grantAdFree();
            resolve('success');
          } else {
            resolve(code === 'USER_CANCELED' ? 'cancelled' : 'failed');
          }
        },
      });
    } catch (error) {
      const code = (error as { code?: string })?.code;
      resolve(code === 'USER_CANCELED' ? 'cancelled' : code === 'UNSUPPORTED_APP_VERSION' ? 'unsupported' : 'failed');
    }
  });
}

export async function fetchAdFreeProduct() {
  if (!isAdFreeSupported()) return null;
  try {
    const res = await IAP.getProductItemList();
    return res.products.find((p) => p.sku === AD_FREE_SKU) || res.products[0] || null;
  } catch {
    return null;
  }
}

/** 앱 시작 시 미완료 주문 복구 — 이미 구매했는데 플래그가 없으면 해금한다. */
export async function recoverAdFreeOrders(): Promise<void> {
  if (!isAdFreeSupported() || hasAdFree() || !IAP.getPendingOrders.isSupported()) return;
  try {
    const res = await IAP.getPendingOrders();
    for (const order of res.orders || []) {
      try {
        grantAdFree(order.orderId);
        if (IAP.completeProductGrant.isSupported()) {
          await IAP.completeProductGrant({ params: { orderId: order.orderId } });
        }
      } catch {
        /* retry on next launch */
      }
    }
  } catch {
    /* ignore */
  }
}
