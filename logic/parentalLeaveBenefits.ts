export interface ParentalLeaveResult {
  monthlyBenefitFirst3Months: number;
  monthlyBenefitAfter3Months: number;
  totalBenefit12Months: number;
}

// 2024년 이후 기준 (전 기간 동일)
const BENEFIT_RATE = 0.8;
const MONTHLY_CAP = 1500000;
const MONTHLY_FLOOR = 700000;

export function calculateParentalLeaveBenefits(monthlyOrdinaryWage: number): ParentalLeaveResult {
  
  const calculatedBenefit = monthlyOrdinaryWage * BENEFIT_RATE;
  const monthlyBenefit = Math.max(MONTHLY_FLOOR, Math.min(calculatedBenefit, MONTHLY_CAP));

  const totalBenefit12Months = monthlyBenefit * 12;

  return {
    monthlyBenefitFirst3Months: monthlyBenefit,
    monthlyBenefitAfter3Months: monthlyBenefit,
    totalBenefit12Months,
  };
}