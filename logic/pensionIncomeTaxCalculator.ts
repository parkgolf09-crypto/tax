
export interface PensionIncomeTaxResult {
  pensionDeduction: number;
  taxBase: number;
  estimatedTax: number;
  taxRate: number;
}

// 연금소득공제 (Pension Income Deduction)
function getPensionDeduction(annualPension: number): number {
  if (annualPension <= 3500000) {
    return annualPension;
  }
  if (annualPension <= 7000000) {
    return 3500000 + (annualPension - 3500000) * 0.4;
  }
  if (annualPension <= 14000000) {
    return 4900000 + (annualPension - 7000000) * 0.2;
  }
  const deduction = 6300000 + (annualPension - 14000000) * 0.1;
  return Math.min(deduction, 9000000); // Max deduction is 9M KRW
}

export function calculatePensionIncomeTax(annualPension: number): PensionIncomeTaxResult {
  const pensionDeduction = getPensionDeduction(annualPension);
  const taxBase = Math.max(0, annualPension - pensionDeduction);

  // Simplified tax rate for separate taxation (usually 3-5%)
  // We use a common rate of 5% for this calculator.
  const taxRate = 5;
  const estimatedTax = taxBase * (taxRate / 100);

  return {
    pensionDeduction,
    taxBase,
    estimatedTax: Math.floor(estimatedTax),
    taxRate,
  };
}
