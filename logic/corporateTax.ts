
export interface CorporateTaxResult {
  taxAmount: number;
  taxRate: string; // 세율 구간을 텍스트로 표현
}

// 2024년 기준 법인세 (2025년에도 동일 적용)
export function calculateCorporateTax(taxableIncome: number): CorporateTaxResult {
  let taxAmount = 0;
  let taxRate = "0%";

  if (taxableIncome <= 0) {
    return { taxAmount: 0, taxRate: "0%" };
  }

  if (taxableIncome <= 200_000_000) {
    taxRate = "9%";
    taxAmount = taxableIncome * 0.09;
  } else if (taxableIncome <= 20_000_000_000) {
    taxRate = "19%";
    taxAmount = 18_000_000 + (taxableIncome - 200_000_000) * 0.19;
  } else if (taxableIncome <= 300_000_000_000) {
    taxRate = "21%";
    taxAmount = 3_780_000_000 + (taxableIncome - 20_000_000_000) * 0.21;
  } else {
    taxRate = "24%";
    taxAmount = 62_580_000_000 + (taxableIncome - 300_000_000_000) * 0.24;
  }
  
  // Local tax is 10% of the corporate tax
  const localTax = taxAmount * 0.1;

  return {
    taxAmount: Math.max(0, taxAmount + localTax),
    taxRate,
  }
}