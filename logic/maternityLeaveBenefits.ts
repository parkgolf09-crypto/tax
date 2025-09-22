export interface MaternityLeaveResult {
  first60DaysBenefit: number;
  last30DaysBenefit: number;
  totalBenefit: number;
}

// 2025년 기준
const GOV_SUPPORT_CAP_MONTHLY = 2100000; // 정부지원 상한액 (월)

export function calculateMaternityLeaveBenefits(monthlyOrdinaryWage: number): MaternityLeaveResult {
  // 최초 60일: 회사에서 통상임금 100% 지급
  const first60DaysBenefit = monthlyOrdinaryWage * 2;

  // 이후 30일: 정부에서 통상임금 100% 지급, 단 상한액 존재
  const last30DaysBenefit = Math.min(monthlyOrdinaryWage, GOV_SUPPORT_CAP_MONTHLY);

  const totalBenefit = first60DaysBenefit + last30DaysBenefit;

  return {
    first60DaysBenefit,
    last30DaysBenefit,
    totalBenefit,
  };
}
