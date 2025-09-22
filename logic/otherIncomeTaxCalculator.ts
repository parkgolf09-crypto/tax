export interface OtherIncomeTaxInput {
  totalIncome: number;
  expenseRate: number; // e.g., 60 for 60%
}

export interface OtherIncomeTaxResult {
  incomeAfterExpenses: number;
  totalTax: number;
}

const WITHHOLDING_RATE = 0.22; // 20% income tax + 2% local tax

export function calculateOtherIncomeTax(input: OtherIncomeTaxInput): OtherIncomeTaxResult {
  const necessaryExpenses = input.totalIncome * (input.expenseRate / 100);
  const incomeAfterExpenses = Math.max(0, input.totalIncome - necessaryExpenses);
  
  // 300만원 초과시 종합과세 대상이 될 수 있으나, 여기서는 원천징수세액만 계산
  const totalTax = incomeAfterExpenses * WITHHOLDING_RATE;

  return {
    incomeAfterExpenses,
    totalTax: Math.floor(totalTax),
  };
}
