
import React, { useState, useEffect, useRef, ReactNode, Suspense, lazy } from 'react';
import type { MenuItemData, MenuCategory } from './types';
const CalculatorModal = lazy(() => import('./components/CalculatorModal'));
const BlogModal = lazy(() => import('./components/BlogModal'));
const AdFreeModal = lazy(() => import('./components/AdFreeModal'));
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import MenuDisplay from './components/MenuDisplay';
import MenuItem from './components/MenuItem';
import InfoModal from './components/InfoModal';
import HookAudioButton from './components/HookAudioButton';
import { BlurFade } from './components/magicui/blur-fade';
import { isInTossApp } from './utils/toss';
import { initTossAds, attachHomeBanner, preloadInterstitial, showInterstitialOnExit } from './utils/ads';
import { hasAdFree, isAdFreeSupported, recoverAdFreeOrders, subscribeAdFree } from './utils/iap';
import { NumberTicker } from './components/magicui/number-ticker';
import { GridPattern } from './components/magicui/grid-pattern';
import './index.css'; // Add this line to import the main CSS

// TypeScript declaration for the Kakao SDK
declare global {
  interface Window {
    Kakao: any;
  }
}

// ===================================================================================
// AdSense Ad Slot IDs
// ===================================================================================
const AD_SLOT_SIDEBAR = '6695242533'; // [디스플레이,반응형]최상단고정 — 토스 앱에서는 사이드바 광고를 노출하지 않는다
const AD_SLOT_CONTENT = '2607785722'; // [디스플레이,수평반응형]중간광고

const taxCalculators: MenuItemData[] = [
  { id: 'earned-income', label: '근로소득세', color: 'bg-sky-200' },
  { id: 'insurance', label: '4대보험', color: 'bg-red-200' },
  { id: 'corporate', label: '법인세', color: 'bg-slate-300' },
  { id: 'comprehensive-income', label: '종합소득세', color: 'bg-teal-200' },
  { id: 'comprehensive-income-surtax', label: '종합소득세 가산세', color: 'bg-amber-200' },
  { id: 'stock-transfer', label: '주식 양도소득세', color: 'bg-lime-200' },
  { id: 'capital-gains', label: '양도소득세', color: 'bg-indigo-200' },
  { id: 'severance-income-tax', label: '퇴직소득세', color: 'bg-rose-200' },
  { id: 'pension-income', label: '연금소득세', color: 'bg-pink-200' },
  { id: 'financial-income', label: '금융소득 종합과세', color: 'bg-purple-200' },
  { id: 'interest-income', label: '이자소득세', color: 'bg-orange-200' },
  { id: 'dividend-income', label: '배당소득세', color: 'bg-yellow-200' },
  { id: 'business-income', label: '사업소득세', color: 'bg-cyan-200' },
  { id: 'other-income', label: '기타소득세', color: 'bg-fuchsia-200' },
  { id: 'daily-worker', label: '일용직소득세', color: 'bg-stone-300' },
  { id: 'industry-code', label: '업종코드 조회', color: 'bg-blue-200' },
  { id: 'health-insurance', label: '지역가입자 건강보험료', color: 'bg-emerald-200' },
];

const workCalculators: MenuItemData[] = [
    { id: 'salary-calculation', label: '연봉 계산기', color: 'bg-slate-300' },
    { id: 'monthly-wage', label: '월급 계산기', color: 'bg-sky-300' },
    { id: 'hourly-wage', label: '시급 계산기', color: 'bg-indigo-300' },
    { id: 'salary-converter', label: '연봉/시급 변환', color: 'bg-orange-200' },
    { id: 'labor-calculation', label: '통상임금 계산기', color: 'bg-emerald-300' },
    { id: 'average-wage', label: '평균임금 계산기', color: 'bg-rose-300' },
];

const severanceCalculators: MenuItemData[] = [
    { id: 'severance-pay-calc', label: '퇴직금 계산기', color: 'bg-amber-300' },
    { id: 'unemployment-benefits', label: '실업급여 계산기', color: 'bg-cyan-300' },
    { id: 'shutdown-allowance', label: '휴업수당 계산기', color: 'bg-pink-300' },
    { id: 'dismissal-notice-allowance', label: '해고예고수당 계산기', color: 'bg-yellow-300' },
];

const leaveCalculators: MenuItemData[] = [
    { id: 'annual-leave', label: '연차 계산기', color: 'bg-teal-300' },
    { id: 'annual-leave-allowance', label: '연차수당 계산기', color: 'bg-blue-300' },
    { id: 'weekly-holiday-allowance', label: '주휴수당 계산기', color: 'bg-green-300' },
];

const childcareCalculators: MenuItemData[] = [
    { id: 'maternity-leave', label: '출산휴가급여 계산기', color: 'bg-red-300' },
    { id: 'parental-leave', label: '육아휴직급여 계산기', color: 'bg-purple-300' },
];


const menuCategories: MenuCategory[] = [
    { title: "세금 계산기", items: taxCalculators },
    { title: "급여 계산기", items: workCalculators },
    { title: "퇴사/퇴직 관련 계산기", items: severanceCalculators },
    { title: "휴가/휴직 관련 계산기", items: leaveCalculators },
    { title: "육아 관련 계산기", items: childcareCalculators },
];

let __order = 0;
menuCategories.forEach((c) => c.items.forEach((it) => { it.order = ++__order; }));

const HERO_BRICKS = [
  { h: 16, c: '#c9d8f7' },
  { h: 24, c: '#9dbbf2' },
  { h: 34, c: '#6d9bee' },
  { h: 46, c: '#3f7af0' },
  { h: 60, c: '#2563eb' },
];

function BlockStack() {
  return (
    <div className="mt-7 mb-1 flex items-end justify-center gap-2" aria-hidden="true">
      {HERO_BRICKS.map((b, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 34, delay: 0.2 + i * 0.07 }}
          style={{
            height: b.h,
            width: 46,
            backgroundColor: b.c,
            transformOrigin: 'bottom',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 3px 8px rgba(37,99,235,0.18)',
          }}
          className="relative rounded-t-[5px] rounded-b-[3px]"
        >
          <span className="absolute -top-[6px] left-1/2 flex -translate-x-1/2 gap-[7px]">
            <i className="block h-[6px] w-[12px] rounded-t-[3px]" style={{ backgroundColor: b.c }} />
            <i className="block h-[6px] w-[12px] rounded-t-[3px]" style={{ backgroundColor: b.c }} />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

const RECENT_KEY = 'taxhub-recent';
const MAX_RECENT = 6;

function App() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; calculator: MenuItemData | null }>({
    isOpen: false,
    calculator: null,
  });
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  
  const isAdminMode = false;

  const [infoModal, setInfoModal] = useState<{
    isOpen: boolean;
    title: string;
    content: ReactNode;
  }>({ isOpen: false, title: '', content: null });

  const [searchQuery, setSearchQuery] = useState('');
  const [blogOpen, setBlogOpen] = useState(false);
  const [adFreeOpen, setAdFreeOpen] = useState(false);
  const [adFree, setAdFree] = useState(hasAdFree());
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerHandleRef = useRef<{ destroy?: () => void } | null>(null);
  const allItems = menuCategories.flatMap((c) => c.items);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? allItems.filter((item) => item.label.toLowerCase().includes(normalizedQuery))
    : [];
  
  const handleMenuItemClick = (item: MenuItemData) => {
    if (item.disabled) return;
    setRecentIds((prev) => {
      const next = [item.id, ...prev.filter((id) => id !== item.id)].slice(0, MAX_RECENT);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
    setModalState({ isOpen: true, calculator: item });
  };
  
  const handleCloseModal = () => {
    setModalState({ isOpen: false, calculator: null });
    showInterstitialOnExit();
  };

  const handleOpenInfoModal = (title: string, content: ReactNode) => {
    setInfoModal({ isOpen: true, title, content });
  };
  const handleCloseInfoModal = () => {
    setInfoModal({ isOpen: false, title: '', content: null });
  };

  // ?calc=<id> 딥링크 — 계산기를 바로 연다 (스크린샷·외부 링크용)
  useEffect(() => {
    const calcId = new URLSearchParams(window.location.search).get('calc');
    if (!calcId) return;
    const item = allItems.find((i) => i.id === calcId);
    if (item) setModalState({ isOpen: true, calculator: item });
  }, []);

  // 인앱 광고 초기화 + 홈 배너 부착 + 전면 광고 프리로드 (토스 앱에서만 동작)
  useEffect(() => {
    if (!isInTossApp()) return;
    initTossAds();
    if (hasAdFree()) return;
    preloadInterstitial();
    bannerHandleRef.current = attachHomeBanner(bannerRef.current);
    return () => {
      bannerHandleRef.current?.destroy?.();
      bannerHandleRef.current = null;
    };
  }, []);

  // 광고 제거 구매 상태 구독 — 구매 완료 시 배너 제거 + 상태 갱신
  useEffect(() => {
    recoverAdFreeOrders();
    return subscribeAdFree(() => {
      setAdFree(true);
      bannerHandleRef.current?.destroy?.();
      bannerHandleRef.current = null;
    });
  }, []);

  useEffect(() => {
    if (window.Kakao && !window.Kakao.isInitialized()) {
      try {
        // TODO: 아래 'YOUR_JAVASCRIPT_APP_KEY'를 실제 카카오톡 JavaScript 앱 키로 교체해야 공유 기능이 정상 작동합니다.
        // 카카오 개발자 센터(https://developers.kakao.com)에서 앱을 만들고 키를 발급받으세요.
        const kakaoAppKey = 'YOUR_JAVASCRIPT_APP_KEY';
        if (kakaoAppKey !== 'YOUR_JAVASCRIPT_APP_KEY') {
          window.Kakao.init(kakaoAppKey);
        }
      } catch(e) {
        console.error("Failed to initialize Kakao SDK.", e);
      }
    }
  }, []);

  const aboutUsContent = (
    <div className="space-y-4 text-gray-700 leading-relaxed">
        <p><strong>소득세 계산기 허브</strong>에 오신 것을 환영합니다.</p>
        <p>저희의 목표는 복잡하고 어려운 세금 및 급여 계산을 누구나 쉽고 편리하게 이용할 수 있도록 돕는 것입니다. 연봉 실수령액, 4대보험, 퇴직금부터 각종 소득세까지, 일상과 직장에서 마주하는 다양한 금융 계산을 위한 원스톱 솔루션을 제공합니다.</p>
        <p>본 계산기 허브는 최신 세법 및 규정을 반영하여 정확한 정보를 제공하고자 노력하고 있으나, 계산 결과는 사용자가 입력한 값을 기준으로 한 추정치이므로 법적 효력을 갖지 않습니다. 정확한 세액 신고나 재무 상담은 반드시 세무사 등 전문가와 상의하시기 바랍니다.</p>
        <p>사용자 여러분의 소중한 피드백을 바탕으로 지속적으로 기능을 개선하고 더 많은 계산기를 추가해나가겠습니다. 감사합니다.</p>
    </div>
  );

  const contactUsContent = (
      <div className="space-y-4 text-gray-700 leading-relaxed">
          <p><strong>소득세 계산기 허브</strong>는 사용자의 편의성을 최우선으로 생각합니다. 서비스 이용 중 발견하신 오류, 기능 개선 제안, 추가되었으면 하는 계산기 등 어떤 의견이든 환영합니다.</p>
          <p>아래 이메일로 연락 주시면 신중하게 검토하여 더 나은 서비스를 만드는 데 반영하겠습니다.</p>
          <div className="text-center my-4">
              <a href="mailto:mobfas.kotra@gmail.com" className="inline-block bg-blue-600 text-white font-bold py-2.5 px-5 rounded-md hover:bg-blue-700 transition-colors text-base">
                  mobfas.kotra@gmail.com
              </a>
          </div>
          <p className="text-sm text-gray-500"><strong>주의:</strong> 저희는 개별적인 세무 상담이나 법률 자문을 제공하지 않습니다. 전문적인 상담이 필요하신 경우, 세무사 또는 관련 전문가에게 문의하시기 바랍니다.</p>
      </div>
  );

  const privacyPolicyContent = (
    <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <h3 className="text-lg font-bold text-gray-800">개인정보 처리방침</h3>
        <p><strong>소득세 계산기 허브</strong>(이하 '서비스')는 사용자의 개인정보를 매우 중요하게 생각하며, 정보통신망 이용촉진 및 정보보호 등에 관한 법률 등 관련 법규를 준수하고 있습니다. 본 서비스는 사용자의 어떠한 개인정보도 수집하거나 저장하지 않음을 명확히 알려드립니다.</p>
        
        <h4 className="text-md font-semibold mt-4 text-gray-800">1. 개인정보 수집 없음</h4>
        <p>본 서비스는 회원가입, 로그인 절차 없이 누구나 이용할 수 있습니다. 계산기 사용 시 입력하는 연봉, 부양가족 수 등의 데이터는 오직 계산 목적으로만 사용되며, 서버로 전송되거나 저장되지 않습니다. 모든 계산은 사용자의 기기(브라우저) 내에서만 처리됩니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">2. 쿠키(Cookie)</h4>
        <p>본 서비스는 원활한 서비스 제공과 통계 분석을 위해 쿠키를 사용할 수 있습니다. 쿠키는 사용자의 컴퓨터 브라우저에 저장되는 작은 데이터 파일로, 개인을 식별하는 정보를 포함하지 않습니다. 사용자는 브라우저 설정을 변경하여 쿠키 저장을 거부할 수 있으나, 이 경우 일부 서비스 이용에 제약이 있을 수 있습니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">3. 로컬 저장 데이터</h4>
        <p>서비스 이용 편의를 위해 최근 사용한 계산기 목록과 TTS 음성 설정이 사용자의 기기 localStorage에만 저장됩니다. 이 데이터는 기기 밖으로 전송되지 않으며, 사용자가 브라우저 설정에서 언제든 삭제할 수 있습니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">4. 외부 링크</h4>
        <p>본 서비스는 외부 사이트(예: 블로그)로 연결되는 링크를 포함할 수 있습니다. 링크된 외부 사이트는 본 서비스의 개인정보 처리방침이 적용되지 않으므로, 해당 사이트의 정책을 확인하시기 바랍니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">5. 정책 변경</h4>
        <p>본 개인정보 처리방침은 법령 및 정부 지침 변경에 따라 내용이 추가, 삭제, 수정될 수 있습니다. 변경 시 서비스 내 공지 또는 본 페이지를 통해 안내드립니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">6. 문의</h4>
        <p>개인정보 처리에 관한 문의는 <a href="mailto:mobfas.kotra@gmail.com" className="text-blue-600 underline">mobfas.kotra@gmail.com</a>으로 연락 주시기 바랍니다.</p>

        <p className="mt-6 text-xs"><strong>최종 수정일:</strong> 2027년 1월 1일</p>
    </div>
);

  const termsContent = (
    <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <h3 className="text-lg font-bold text-gray-800">이용약관</h3>
        <p>본 약관은 <strong>소득세 계산기 허브</strong>(이하 '서비스')의 이용 조건 및 책임에 관한 사항을 규정합니다. 서비스를 이용하시면 본 약관에 동의한 것으로 간주됩니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제1조 (서비스 내용)</h4>
        <p>서비스는 소득세, 급여, 퇴직금, 각종 수당 등 세금·노무 관련 계산을 제공하는 무료 도구 모음입니다. 회원가입 없이 누구나 이용할 수 있습니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제2조 (면책 조항)</h4>
        <ul className="list-disc pl-5 space-y-1">
            <li>계산 결과는 사용자가 입력한 값을 기준으로 한 <strong>추정치</strong>이며, 법적 효력을 갖지 않습니다.</li>
            <li>실제 세액·수당은 공제 항목, 근무 형태, 최신 세법 및 지침에 따라 달라질 수 있습니다.</li>
            <li>세금 신고, 급여 지급, 법적 분쟁 등의 목적에는 반드시 세무사 등 전문가와 상담하시기 바랍니다.</li>
            <li>서비스는 "있는 그대로" 제공되며, 정확성·완전성·특정 목적 적합성에 대해 보증하지 않습니다.</li>
        </ul>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제3조 (서비스 변경 및 중단)</h4>
        <p>서비스는 사전 통지 없이 내용 변경, 기능 추가·삭제, 일시 또는 영구 중단될 수 있습니다. 다만 중요한 변경 사항은 가능한 범위에서 서비스 내 공지합니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제4조 (지식재산권)</h4>
        <p>서비스의 화면 구성, 디자인, 계산 로직 및 콘텐츠에 대한 권리는 서비스 운영자에게 있습니다. 사용자는 개인적·비상업적 목적으로만 이용할 수 있습니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제5조 (금지 행위)</h4>
        <ul className="list-disc pl-5 space-y-1">
            <li>서비스의 계산 결과를 이용한 사기·기망 행위</li>
            <li>서비스 운영을 방해하는 행위 (자동화된 대량 요청, 서버 과부하 유발 등)</li>
            <li>법령 또는 공서양속에 위반되는 이용</li>
        </ul>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제6조 (약관의 변경)</h4>
        <p>본 약관은 관련 법령 변경 또는 서비스 정책 변경에 따라 수정될 수 있으며, 변경 시 서비스 내 공지 또는 본 페이지를 통해 안내드립니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">제7조 (문의)</h4>
        <p>약관 및 서비스에 관한 문의는 <a href="mailto:mobfas.kotra@gmail.com" className="text-blue-600 underline">mobfas.kotra@gmail.com</a>으로 연락 주시기 바랍니다.</p>

        <p className="mt-6 text-xs"><strong>시행일:</strong> 2027년 1월 1일</p>
    </div>
);


  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes sparkle {
          0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
          50% { transform: scale(1) rotate(180deg); opacity: 1; }
          60%, 90% { opacity: 0; }
        }
        .sparkle {
          position: absolute;
          width: 5px;
          height: 5px;
          background-color: #FBBF24; /* amber-400 */
          border-radius: 50%;
          box-shadow: 0 0 8px 2px #FBBF24;
          animation: sparkle 2.5s linear infinite;
          pointer-events: none;
          z-index: 20;
        }
      `}</style>
      <div className="min-h-screen text-[#1c1c1e]">
        <div className="max-w-3xl mx-auto p-4 sm:p-6">
            <header className="relative text-center pt-4 pb-8 sm:pt-6 sm:pb-10 overflow-hidden">
                <GridPattern width={28} height={28} className="text-slate-300/40" />
                <div className="relative">
                <h1 className="toss-title text-[#2a3b4d]">
                    소득세 계산기 허브
                </h1>
                <p className="mt-3 text-[15px] text-gray-500">
                    <NumberTicker value={32} className="font-bold text-gray-700" />가지 세금·급여 계산을 한 곳에서, 가입 없이 바로 계산해보세요.
                </p>
                <BlockStack />
                <div className="mt-3 flex justify-center">
                    <HookAudioButton hookId="app-title" />
                </div>
                <div className="mt-5 relative max-w-sm mx-auto">
                    <MagnifyingGlass size={16} weight="bold" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="계산기 검색 (예: 연봉, 퇴직, 연차)"
                        aria-label="계산기 검색"
                        className="w-full pl-10 pr-9 py-3 bg-white border border-gray-200 rounded-full text-[15px] shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="검색어 지우기"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        >
                            <X size={14} weight="bold" />
                        </button>
                    )}
                </div>
                </div>
            </header>
            
            <div className="flex flex-col gap-8 pt-6">
                <main className="w-full">
                    {normalizedQuery ? (
                        <BlurFade inView delay={0.05}>
                        <section>
                            <h2 className="toss-section-title text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">
                                검색 결과 {searchResults.length}개
                            </h2>
                            {searchResults.length > 0 ? (
                                <div className="flex flex-col gap-5">
                                    {searchResults.map((item) => (
                                        <MenuItem key={item.id} item={item} onItemClick={handleMenuItemClick} />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 py-10 text-[15px]">
                                    <MagnifyingGlass size={28} weight="regular" className="mx-auto mb-2 text-gray-300" />
                                    "{searchQuery}"에 맞는 계산기가 없습니다.
                                </p>
                            )}
                        </section>
                        </BlurFade>
                    ) : (
                        <>
                            {recentIds.length > 0 && (
                                <BlurFade inView delay={0.05} className="mb-8">
                                <section>
                                    <h2 className="toss-section-title text-gray-800 mb-4 pb-2 border-b-2 border-gray-200">
                                        최근 사용
                                    </h2>
                                    <div className="flex flex-col gap-5">
                                        {recentIds.map((id) => {
                                            const item = allItems.find((i) => i.id === id);
                                            if (!item) return null;
                                            return <MenuItem key={item.id} item={item} onItemClick={handleMenuItemClick} />;
                                        })}
                                    </div>
                                </section>
                                </BlurFade>
                            )}
                            <MenuDisplay
                                categories={menuCategories}
                                onItemClick={handleMenuItemClick}
                                adSlot={AD_SLOT_CONTENT}
                                isAdminMode={isAdminMode}
                            />
                        </>
                    )}
                </main>
            </div>

            {isInTossApp() && !adFree && (
                <div ref={bannerRef} className="w-full mt-8" style={{ minHeight: 102 }} />
            )}

            <BlurFade inView delay={0.1}>
            <footer className="w-full text-center mt-auto pt-12 pb-6">
                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-3">
                    {isInTossApp() ? (
                        <>
                            <button onClick={() => handleOpenInfoModal('About Us', aboutUsContent)} className="text-xs text-gray-500 hover:text-gray-800 transition-colors">
                                소개
                            </button>
                            <button onClick={() => handleOpenInfoModal('Contact Us', contactUsContent)} className="text-xs text-gray-500 hover:text-gray-800 transition-colors">
                                문의
                            </button>
                            <button onClick={() => handleOpenInfoModal('Privacy Policy', privacyPolicyContent)} className="text-xs text-gray-500 hover:text-gray-800 transition-colors">
                                개인정보처리방침
                            </button>
                            <button onClick={() => handleOpenInfoModal('이용약관', termsContent)} className="text-xs text-gray-500 hover:text-gray-800 transition-colors">
                                이용약관
                            </button>
                            <button onClick={() => setBlogOpen(true)} className="text-xs text-gray-500 hover:text-gray-800 transition-colors">
                                블로그
                            </button>
                            {!adFree && isAdFreeSupported() && (
                                <button onClick={() => setAdFreeOpen(true)} className="text-xs text-amber-600 hover:text-amber-800 transition-colors font-medium">
                                    광고 없이 보기
                                </button>
                            )}
                            {adFree && (
                                <span className="text-xs text-emerald-600 font-medium">광고 제거됨</span>
                            )}
                        </>
                    ) : (
                        <>
                            <a href="/about.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">소개</a>
                            <a href="/contact.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">고객센터</a>
                            <a href="/guide.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">이용 가이드</a>
                            <a href="/blog/index.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">블로그</a>
                            <a href="/privacy.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">개인정보처리방침</a>
                            <a href="/terms.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">이용약관</a>
                            <a href="/refunds.html" className="text-xs text-gray-500 hover:text-gray-800 transition-colors">환불·취소</a>
                        </>
                    )}
                </div>
                <p className="text-xs text-gray-400">© 2027 소득세 계산기 허브 · 문의: mobfas.kotra@gmail.com</p>
            </footer>
            </BlurFade>
        </div>
      </div>
      <Suspense fallback={null}>
      <CalculatorModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        calculator={modalState.calculator}
        isAdminMode={isAdminMode}
        adSlot={AD_SLOT_CONTENT}
      />
      </Suspense>
      <InfoModal
        isOpen={infoModal.isOpen}
        onClose={handleCloseInfoModal}
        title={infoModal.title}
      >
        {infoModal.content}
      </InfoModal>
      <Suspense fallback={null}>
        <BlogModal isOpen={blogOpen} onClose={() => setBlogOpen(false)} />
      </Suspense>
      <Suspense fallback={null}>
        <AdFreeModal isOpen={adFreeOpen} onClose={() => setAdFreeOpen(false)} />
      </Suspense>
    </>
  );
}

export default App;
