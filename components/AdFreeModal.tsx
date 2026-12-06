import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkle, CheckCircle } from '@phosphor-icons/react';
import { hasAdFree, isAdFreeSupported, purchaseAdFree } from '../utils/iap';

interface AdFreeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdFreeModal({ isOpen, onClose }: AdFreeModalProps) {
  const [purchasing, setPurchasing] = useState(false);
  const [done, setDone] = useState(hasAdFree());

  const handlePurchase = async () => {
    if (purchasing) return;
    setPurchasing(true);
    const result = await purchaseAdFree();
    setPurchasing(false);
    if (result === 'success') {
      setDone(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="닫기"
            >
              <X size={20} />
            </button>

            {done ? (
              <div className="text-center py-4">
                <CheckCircle size={48} className="mx-auto text-emerald-500 mb-3" weight="fill" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">광고가 제거되었습니다</h3>
                <p className="text-sm text-gray-500">이제 모든 화면에서 광고 없이 이용할 수 있어요. 감사합니다!</p>
                <button
                  onClick={onClose}
                  className="mt-5 w-full py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
                >
                  확인
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-5">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-amber-100 flex items-center justify-center">
                    <Sparkle size={24} className="text-amber-500" weight="fill" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">광고 없이 보기</h3>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    모든 계산기를 광고 없이 깔끔하게 이용하세요.<br />
                    당신의 커피 한 잔으로 서버를 운영합니다.
                  </p>
                </div>

                <button
                  onClick={handlePurchase}
                  disabled={purchasing || !isAdFreeSupported()}
                  className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {purchasing ? '결제 진행 중…' : '광고 제거 구매하기 · ₩4,180'}
                </button>
                <p className="text-xs text-gray-400 text-center mt-3">
                  1회 결제로 영구 적용 · 언제든 토스 앱 주문내역에서 환불 가능
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
