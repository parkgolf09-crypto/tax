
import React, { useState, useEffect, ReactNode } from 'react';
import type { MenuItemData } from './types';
import CalculatorModal from './components/CalculatorModal';
import {
  EarnedIncomeTaxIcon, FourMajorInsurancesIcon, CorporateTaxIcon, ComprehensiveIncomeTaxIcon, ComprehensiveIncomeSurtaxIcon,
  StockTransferTaxIcon, CapitalGainsTaxIcon, SeveranceIncomeTaxIcon, PensionIncomeTaxIcon, FinancialIncomeTaxIcon,
  InterestIncomeTaxIcon, DividendIncomeTaxIcon, BusinessIncomeTaxIcon, OtherIncomeTaxIcon, DailyWorkerTaxIcon,
  IndustryCodeLookupIcon, HealthInsuranceIcon, YearlySalaryIcon, MonthlySalaryIcon, HourlyWageIcon,
  OrdinaryWageIcon, AverageWageIcon, SeverancePayCalcIcon, UnemploymentBenefitsIcon, ShutdownAllowanceIcon,
  DismissalNoticeAllowanceIcon, AnnualLeaveIcon, AnnualLeaveAllowanceIcon, WeeklyHolidayAllowanceIcon,
  MaternityLeaveIcon, ParentalLeaveIcon, SalaryConverterIcon
} from './components/Icons';
import EmbedInstructions from './components/EmbedInstructions';
import MenuDisplay from './components/MenuDisplay';
import type { MenuCategory } from './types';
import AdsensePlaceholder from './components/AdsensePlaceholder';
import InfoModal from './components/InfoModal';
import BlogModal from './components/BlogModal';
import ScheduledPostUploader from './components/ScheduledPostUploader';
import Snowfall from './components/Snowfall';
import SantaSleigh from './components/SantaSleigh';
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
const AD_SLOT_SIDEBAR = '6695242533'; // [디스플레이,반응형]최상단고정
const AD_SLOT_CONTENT = '2607785722'; // [디스플레이,수평반응형]중간광고

const taxCalculators: MenuItemData[] = [
  { id: 'earned-income', label: '근로소득세', icon: <EarnedIncomeTaxIcon />, color: 'bg-sky-200' },
  { id: 'insurance', label: '4대보험', icon: <FourMajorInsurancesIcon />, color: 'bg-red-200' },
  { id: 'corporate', label: '법인세', icon: <CorporateTaxIcon />, color: 'bg-slate-300' },
  { id: 'comprehensive-income', label: '종합소득세', icon: <ComprehensiveIncomeTaxIcon />, color: 'bg-teal-200' },
  { id: 'comprehensive-income-surtax', label: '종합소득세 가산세', icon: <ComprehensiveIncomeSurtaxIcon />, color: 'bg-amber-200' },
  { id: 'stock-transfer', label: '주식 양도소득세', icon: <StockTransferTaxIcon />, color: 'bg-lime-200' },
  { id: 'capital-gains', label: '양도소득세', icon: <CapitalGainsTaxIcon />, color: 'bg-indigo-200' },
  { id: 'severance-income-tax', label: '퇴직소득세', icon: <SeveranceIncomeTaxIcon />, color: 'bg-rose-200' },
  { id: 'pension-income', label: '연금소득세', icon: <PensionIncomeTaxIcon />, color: 'bg-pink-200' },
  { id: 'financial-income', label: '금융소득 종합과세', icon: <FinancialIncomeTaxIcon />, color: 'bg-purple-200' },
  { id: 'interest-income', label: '이자소득세', icon: <InterestIncomeTaxIcon />, color: 'bg-orange-200' },
  { id: 'dividend-income', label: '배당소득세', icon: <DividendIncomeTaxIcon />, color: 'bg-yellow-200' },
  { id: 'business-income', label: '사업소득세', icon: <BusinessIncomeTaxIcon />, color: 'bg-cyan-200' },
  { id: 'other-income', label: '기타소득세', icon: <OtherIncomeTaxIcon />, color: 'bg-fuchsia-200' },
  { id: 'daily-worker', label: '일용직소득세', icon: <DailyWorkerTaxIcon />, color: 'bg-stone-300' },
  { id: 'industry-code', label: '업종코드 조회', icon: <IndustryCodeLookupIcon />, color: 'bg-blue-200' },
  { id: 'health-insurance', label: '지역가입자 건강보험료', icon: <HealthInsuranceIcon />, color: 'bg-emerald-200' },
];

const workCalculators: MenuItemData[] = [
    { id: 'salary-calculation', label: '연봉 계산기', icon: <YearlySalaryIcon />, color: 'bg-slate-300' },
    { id: 'monthly-wage', label: '월급 계산기', icon: <MonthlySalaryIcon />, color: 'bg-sky-300' },
    { id: 'hourly-wage', label: '시급 계산기', icon: <HourlyWageIcon />, color: 'bg-indigo-300' },
    { id: 'salary-converter', label: '연봉/시급 변환', icon: <SalaryConverterIcon />, color: 'bg-orange-200' },
    { id: 'labor-calculation', label: '통상임금 계산기', icon: <OrdinaryWageIcon />, color: 'bg-emerald-300' },
    { id: 'average-wage', label: '평균임금 계산기', icon: <AverageWageIcon />, color: 'bg-rose-300' },
];

const severanceCalculators: MenuItemData[] = [
    { id: 'severance-pay-calc', label: '퇴직금 계산기', icon: <SeverancePayCalcIcon />, color: 'bg-amber-300' },
    { id: 'unemployment-benefits', label: '실업급여 계산기', icon: <UnemploymentBenefitsIcon />, color: 'bg-cyan-300' },
    { id: 'shutdown-allowance', label: '휴업수당 계산기', icon: <ShutdownAllowanceIcon />, color: 'bg-pink-300' },
    { id: 'dismissal-notice-allowance', label: '해고예고수당 계산기', icon: <DismissalNoticeAllowanceIcon />, color: 'bg-yellow-300' },
];

const leaveCalculators: MenuItemData[] = [
    { id: 'annual-leave', label: '연차 계산기', icon: <AnnualLeaveIcon />, color: 'bg-teal-300' },
    { id: 'annual-leave-allowance', label: '연차수당 계산기', icon: <AnnualLeaveAllowanceIcon />, color: 'bg-blue-300' },
    { id: 'weekly-holiday-allowance', label: '주휴수당 계산기', icon: <WeeklyHolidayAllowanceIcon />, color: 'bg-green-300' },
];

const childcareCalculators: MenuItemData[] = [
    { id: 'maternity-leave', label: '출산휴가급여 계산기', icon: <MaternityLeaveIcon />, color: 'bg-red-300' },
    { id: 'parental-leave', label: '육아휴직급여 계산기', icon: <ParentalLeaveIcon />, color: 'bg-purple-300' },
];


const menuCategories: MenuCategory[] = [
    { title: "세금 계산기", items: taxCalculators },
    { title: "급여 계산기", items: workCalculators },
    { title: "퇴사/퇴직 관련 계산기", items: severanceCalculators },
    { title: "휴가/휴직 관련 계산기", items: leaveCalculators },
    { title: "육아 관련 계산기", items: childcareCalculators },
];

function App() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; calculator: MenuItemData | null }>({
    isOpen: false,
    calculator: null,
  });
  
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);

  const [infoModal, setInfoModal] = useState<{
    isOpen: boolean;
    title: string;
    content: ReactNode;
  }>({ isOpen: false, title: '', content: null });
  
  const handleMenuItemClick = (item: MenuItemData) => {
    if (item.disabled) return;
    setModalState({ isOpen: true, calculator: item });
  };
  
  const handleCloseModal = () => {
    setModalState({ isOpen: false, calculator: null });
  };

  const handleOpenInfoModal = (title: string, content: ReactNode) => {
    setInfoModal({ isOpen: true, title, content });
  };
  const handleCloseInfoModal = () => {
    setInfoModal({ isOpen: false, title: '', content: null });
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    setIsAdminMode(queryParams.get('admin') === 'true');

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

        <h4 className="text-md font-semibold mt-4 text-gray-800">3. 외부 링크</h4>
        <p>본 서비스는 외부 사이트(예: 블로그)로 연결되는 링크를 포함할 수 있습니다. 링크된 외부 사이트는 본 서비스의 개인정보 처리방침이 적용되지 않으므로, 해당 사이트의 정책을 확인하시기 바랍니다.</p>

        <h4 className="text-md font-semibold mt-4 text-gray-800">4. 정책 변경</h4>
        <p>본 개인정보 처리방침은 법령 및 정부 지침 변경에 따라 내용이 추가, 삭제, 수정될 수 있습니다.</p>

        <p className="mt-6 text-xs"><strong>최종 수정일:</strong> 2025년 9월 1일</p>
    </div>
);


  return (
    <>
      <Snowfall />
      <SantaSleigh />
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

        /* Snowfall Animation */
        .snowfall-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9998; /* High z-index, but below modals */
          overflow: hidden;
        }
        .snowflake {
          position: absolute;
          top: -20px;
          color: white;
          user-select: none;
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          text-shadow: 0 0 5px #00000033;
        }
        @keyframes fall {
          to {
            transform: translateY(105vh);
          }
        }
        
        /* Santa Sleigh Animation */
        .santa-sleigh-container {
          position: fixed;
          top: 50px;
          left: -200px; /* Start off-screen */
          z-index: 9999;
          pointer-events: none;
          animation: fly-across 25s linear infinite;
          animation-delay: 3s;
        }
        @keyframes fly-across {
          0% {
            transform: translateX(0) translateY(0);
          }
          100% {
            transform: translateX(calc(100vw + 200px)) translateY(-40px);
          }
        }
      `}</style>
      <div className="bg-green-50 min-h-screen text-[#2a3b4d]">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
            <nav className="flex justify-end items-center gap-4 mb-4 border-b pb-2">
                <button 
                    onClick={() => setIsBlogOpen(true)}
                    className="text-sm font-semibold text-white bg-red-600 px-3 py-1.5 rounded-md hover:bg-red-700 transition-all shadow-sm"
                >
                    블로그
                </button>
                <button onClick={() => handleOpenInfoModal('About Us', aboutUsContent)} className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors">
                    About Us
                </button>
                <button onClick={() => handleOpenInfoModal('Contact Us', contactUsContent)} className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors">
                    Contact Us
                </button>
                <button onClick={() => handleOpenInfoModal('Privacy Policy', privacyPolicyContent)} className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors">
                    Privacy Policy
                </button>
            </nav>
            <header className="text-center pt-4 pb-8 sm:pt-6 sm:pb-12">
                <div className="flex justify-center items-center gap-4">
                    <span className="text-3xl sm:text-4xl md:text-5xl" role="img" aria-label="Christmas Tree">🎄</span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 drop-shadow-md bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">
                        소득세 계산기 허브
                    </h1>
                    <span className="text-3xl sm:text-4xl md:text-5xl" role="img" aria-label="Christmas Tree">🎄</span>
                </div>
                <p className="mt-3 text-base sm:text-lg text-gray-500">
                    다양한 소득세 및 급여 관련 계산을 한 곳에서 쉽고 편리하게 계산해보세요.
                </p>
            </header>
            
            {isAdminMode && <ScheduledPostUploader />}
            {isAdminMode && <EmbedInstructions isAdminMode={isAdminMode} />}
            
            <div className="flex flex-col lg:flex-row gap-8 pt-8">
                <main className="w-full lg:w-2/3">
                    <MenuDisplay 
                        categories={menuCategories} 
                        onItemClick={handleMenuItemClick}
                        adSlot={AD_SLOT_CONTENT}
                        isAdminMode={isAdminMode}
                    />
                </main>
                <aside className="w-full lg:w-1/3">
                    <div className="sticky top-6">
                        <AdsensePlaceholder 
                            isAdminMode={isAdminMode} 
                            adSlot={AD_SLOT_SIDEBAR}
                        />
                    </div>
                </aside>
            </div>
            
            <footer className="w-full text-center mt-auto pt-16 pb-4">
                <p className="text-xs text-gray-400">© {new Date().getFullYear()} 소득세 계산기</p>
            </footer>
        </div>
      </div>
      <CalculatorModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        calculator={modalState.calculator}
        isAdminMode={isAdminMode}
        adSlot={AD_SLOT_CONTENT}
      />
       <InfoModal
        isOpen={infoModal.isOpen}
        onClose={handleCloseInfoModal}
        title={infoModal.title}
      >
        {infoModal.content}
      </InfoModal>
      <BlogModal 
        isOpen={isBlogOpen}
        onClose={() => setIsBlogOpen(false)}
      />
    </>
  );
}

export default App;
