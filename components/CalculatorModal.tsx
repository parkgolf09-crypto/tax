
import React, { useEffect, useRef } from 'react';
import type { MenuItemData } from '../types';
import { ArrowLeft } from '@phosphor-icons/react';
import SalaryCalculatorForm from './SalaryCalculatorForm';
import MonthlyWageCalculatorForm from './MonthlyWageCalculatorForm';
import HourlyWageCalculatorForm from './HourlyWageCalculatorForm';
import SeverancePayCalculatorForm from './SeverancePayCalculatorForm';
import EarnedIncomeTaxCalculatorForm from './EarnedIncomeTaxCalculatorForm';
import FourMajorInsurancesForm from './FourMajorInsurancesForm';
import CorporateTaxForm from './CorporateTaxForm';
import InterestIncomeTaxForm from './InterestIncomeTaxForm';
import DividendIncomeTaxForm from './DividendIncomeTaxForm';
import DailyWorkerTaxForm from './DailyWorkerTaxForm';
import ComprehensiveIncomeTaxForm from './ComprehensiveIncomeTaxForm';
import ComprehensiveIncomeTaxSurtaxForm from './ComprehensiveIncomeTaxSurtaxForm';
import OverseasStockTaxForm from './OverseasStockTaxForm';
import LandCapitalGainsTaxForm from './LandCapitalGainsTaxForm';
import SeveranceIncomeTaxForm from './SeveranceIncomeTaxForm';
import PensionIncomeTaxForm from './PensionIncomeTaxForm';
import FinancialIncomeTaxForm from './FinancialIncomeTaxForm';
import BusinessIncomeTaxForm from './BusinessIncomeTaxForm';
import OtherIncomeTaxForm from './OtherIncomeTaxForm';
import LaborCalculatorForm from './LaborCalculatorForm';
import IndustryCodeLookupForm from './IndustryCodeLookupForm';
import HealthInsuranceForm from './HealthInsuranceForm';
import MaternityLeaveBenefitsForm from './MaternityLeaveBenefitsForm';
import ParentalLeaveBenefitsForm from './ParentalLeaveBenefitsForm';
import AverageWageForm from './AverageWageForm';
import UnemploymentBenefitsForm from './UnemploymentBenefitsForm';
import ShutdownAllowanceForm from './ShutdownAllowanceForm';
import DismissalNoticeAllowanceForm from './DismissalNoticeAllowanceForm';
import AnnualLeaveCalculatorForm from './AnnualLeaveCalculatorForm';
import AnnualLeaveAllowanceForm from './AnnualLeaveAllowanceForm';
import WeeklyHolidayAllowanceForm from './WeeklyHolidayAllowanceForm';
import OrdinaryWageForm from './OrdinaryWageForm';
import HookAudioButton from './HookAudioButton';


interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  calculator: MenuItemData | null;
  isAdminMode: boolean;
  adSlot: string;
}

const CalculatorModal: React.FC<CalculatorModalProps> = ({ isOpen, onClose, calculator, isAdminMode, adSlot }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prevOverflow; };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      // Auto-focus on the first focusable element
      const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length > 1) { // More than just the close button
        focusableElements[1].focus(); // Focus the second element (usually the first input)
      } else if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }

      // Focus trapping
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Tab' && modalRef.current) {
          const focusable = Array.from(modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          ));
          if (focusable.length === 0) return;

          const firstElement = focusable[0];
          const lastElement = focusable[focusable.length - 1];

          if (e.shiftKey) { // Shift + Tab
            if (document.activeElement === firstElement) {
              lastElement.focus();
              e.preventDefault();
            }
          } else { // Tab
            if (document.activeElement === lastElement) {
              firstElement.focus();
              e.preventDefault();
            }
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  // 계산 결과(ResultPanel, role="status")가 나타나면 자동으로 화면에 보이게 스크롤
  useEffect(() => {
    const root = modalRef.current;
    if (!isOpen || !root) return;
    let lastPanel: Element | null = null;
    const observer = new MutationObserver(() => {
      const panel = root.querySelector('[role="status"]');
      if (panel && panel !== lastPanel) {
        lastPanel = panel;
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [isOpen, calculator?.id]);


  if (!isOpen || !calculator) return null;

  const renderCalculatorForm = () => {
    // By adding a unique `key` to each form, we ensure that React creates a new
    // component instance every time a different calculator is selected,
    // which automatically resets the form's state. This is a crucial UX improvement.
    const formProps = { isAdminMode, adSlot, key: calculator.id };
    switch (calculator.id) {
      case 'earned-income':
        return <EarnedIncomeTaxCalculatorForm {...formProps} />;
      case 'salary-calculation':
        return <SalaryCalculatorForm {...formProps} />;
      case 'monthly-wage':
        return <MonthlyWageCalculatorForm {...formProps} />;
      case 'hourly-wage':
        return <HourlyWageCalculatorForm {...formProps} />;
      case 'severance-pay-calc':
        return <SeverancePayCalculatorForm {...formProps} />;
      case 'insurance':
        return <FourMajorInsurancesForm {...formProps} />;
      case 'corporate':
        return <CorporateTaxForm {...formProps} />;
      case 'interest-income':
        return <InterestIncomeTaxForm {...formProps} />;
      case 'dividend-income':
        return <DividendIncomeTaxForm {...formProps} />;
      case 'daily-worker':
        return <DailyWorkerTaxForm {...formProps} />;
      case 'comprehensive-income':
        return <ComprehensiveIncomeTaxForm {...formProps} />;
      case 'comprehensive-income-surtax':
        return <ComprehensiveIncomeTaxSurtaxForm {...formProps} />;
      case 'stock-transfer':
        return <OverseasStockTaxForm {...formProps} />;
      case 'capital-gains':
        return <LandCapitalGainsTaxForm {...formProps} />;
      case 'severance-income-tax':
        return <SeveranceIncomeTaxForm {...formProps} />;
      case 'pension-income':
        return <PensionIncomeTaxForm {...formProps} />;
      case 'financial-income':
        return <FinancialIncomeTaxForm {...formProps} />;
      case 'business-income':
        return <BusinessIncomeTaxForm {...formProps} />;
      case 'other-income':
        return <OtherIncomeTaxForm {...formProps} />;
      case 'labor-calculation': // This ID is for 통상임금 계산기
        return <OrdinaryWageForm {...formProps} />;
      case 'salary-converter':
        return <LaborCalculatorForm {...formProps} />;
      case 'industry-code':
        return <IndustryCodeLookupForm key={calculator.id} />;
       case 'health-insurance':
        return <HealthInsuranceForm {...formProps} />;
      case 'average-wage':
        return <AverageWageForm {...formProps} />;
      case 'unemployment-benefits':
        return <UnemploymentBenefitsForm {...formProps} />;
      case 'shutdown-allowance':
        return <ShutdownAllowanceForm {...formProps} />;
      case 'dismissal-notice-allowance':
        return <DismissalNoticeAllowanceForm {...formProps} />;
      case 'annual-leave':
        return <AnnualLeaveCalculatorForm {...formProps} />;
      case 'annual-leave-allowance':
        return <AnnualLeaveAllowanceForm {...formProps} />;
      case 'weekly-holiday-allowance':
        return <WeeklyHolidayAllowanceForm {...formProps} />;
      case 'maternity-leave':
        return <MaternityLeaveBenefitsForm {...formProps} />;
      case 'parental-leave':
        return <ParentalLeaveBenefitsForm {...formProps} />;
      default:
        return <div className="text-center text-gray-600 p-8">
            <h3 className="font-bold text-lg mb-2">계산기 준비 중입니다.</h3>
            <p>선택하신 계산기는 현재 준비 중에 있습니다. 빠른 시일 내에 제공해드리겠습니다.</p>
        </div>;
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-end sm:items-start sm:pt-16 px-0 sm:px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calculator-title"
    >
      <div 
        ref={modalRef}
        className="bg-white shadow-2xl w-full sm:max-w-lg relative animate-fade-in-up flex flex-col h-[100dvh] sm:h-auto sm:max-h-[calc(100vh-10rem)] rounded-none sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex-shrink-0 flex items-center justify-between px-4 sm:px-5 py-4 border-b border-gray-200 sticky top-0 bg-white z-10 rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center ${calculator.color} text-slate-800`}>
                <span className="text-[12px] font-bold leading-none">{calculator.order != null ? String(calculator.order).padStart(2, '0') : ''}</span>
            </div>
            <h2 id="calculator-title" className="toss-section-title text-[#2a3b4d]">{calculator.label}</h2>
          </div>
          <div className="flex items-center gap-2">
            <HookAudioButton hookId={calculator.id} />
          <button 
            onClick={onClose} 
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors px-3 py-1.5 rounded-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="뒤로가기"
          >
            <ArrowLeft size={16} weight="bold" />
            뒤로가기
          </button>
          </div>
        </header>
        <main className="calc-modal p-[26px] overflow-y-auto">
          {renderCalculatorForm()}
          <p className="mt-6 text-xs text-gray-400 leading-relaxed">
            * 계산 결과는 입력값을 기준으로 한 추정치입니다. 실제 세액·수당은 공제 항목, 근무 형태, 최신 세법에 따라 달라질 수 있으니 신고·지급 전 세무사 또는 관할 기관에서 확인하세요.
          </p>
        </main>
      </div>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CalculatorModal;