export interface CorporateTaxResult {
  taxAmount: number;
  taxRate: number;
}

// 2025년 기준 법인세
export function calculateCorporateTax(taxableIncome: number): CorporateTaxResult {
  let taxAmount = 0;
  let taxRate = 0;

  if (taxableIncome <= 0) {
    return { taxAmount: 0, taxRate: 0 };
  }

  if (taxableIncome <= 200_000_000) {
    taxRate = 0.10;
    taxAmount = taxableIncome * taxRate;
  } else if (taxableIncome <= 20_000_000_000) {
    taxRate = 0.20;
    taxAmount = 20_000_000 + (taxableIncome - 200_000_000) * taxRate;
  } else if (taxableIncome <= 300_000_000_000) {
    taxRate = 0.22;
    taxAmount = 3_980_000_000 + (taxableIncome - 20_000_000_000) * taxRate;
  } else {
    taxRate = 0.25;
    taxAmount = 65_580_000_000 + (taxableIncome - 300_000_000_000) * taxRate;
  }
  
  return {
    taxAmount: Math.max(0, taxAmount),
    taxRate,
  }
}
