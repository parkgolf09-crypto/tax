export function calculateDailyWorkerTax(dailyWage: number): number {
  const DEDUCTION = 150000; // 일 근로소득공제
  const TAX_RATE = 0.06; // 최저 세율
  const TAX_CREDIT_RATE = 0.55; // 근로소득세액공제

  const taxBase = Math.max(0, dailyWage - DEDUCTION);
  const calculatedTax = taxBase * TAX_RATE;
  const taxCredit = calculatedTax * TAX_CREDIT_RATE;
  const finalTax = calculatedTax - taxCredit;

  return Math.floor(finalTax / 10) * 10; // 10원 단위 절사
}
