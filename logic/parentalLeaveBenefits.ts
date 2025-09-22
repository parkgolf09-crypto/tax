export interface ParentalLeaveResult {
  monthlyBenefitFirst3Months: number;
  monthlyBenefitAfter3Months: number;
  totalBenefit12Months: number;
}

// 2025년 기준
const RATE_FIRST_3_MONTHS = 0.8;
const CAP_FIRST_3_MONTHS = 1500000;
const FLOOR_FIRST_3_MONTHS = 700000;

const RATE_AFTER_3_MONTHS = 0.5;
const CAP_AFTER_3_MONTHS = 1200000;
const FLOOR_AFTER_3_MONTHS = 700000;

export function calculateParentalLeaveBenefits(monthlyOrdinaryWage: number): ParentalLeaveResult {
  // 1~3개월 급여
  const first3MonthsCalc = monthlyOrdinaryWage * RATE_FIRST_3_MONTHS;
  const monthlyBenefitFirst3Months = Math.max(FLOOR_FIRST_3_MONTHS, Math.min(first3MonthsCalc, CAP_FIRST_3_MONTHS));

  // 4~12개월 급여
  const after3MonthsCalc = monthlyOrdinaryWage * RATE_AFTER_3_MONTHS;
  const monthlyBenefitAfter3Months = Math.max(FLOOR_AFTER_3_MONTHS, Math.min(after3MonthsCalc, CAP_AFTER_3_MONTHS));
  
  const totalBenefit12Months = (monthlyBenefitFirst3Months * 3) + (monthlyBenefitAfter3Months * 9);

  return {
    monthlyBenefitFirst3Months,
    monthlyBenefitAfter3Months,
    totalBenefit12Months,
  };
}
