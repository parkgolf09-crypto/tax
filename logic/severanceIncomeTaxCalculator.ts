import { getAnnualTax } from './salaryCalculator';

export interface SeveranceIncomeTaxInput {
  severancePay: number;
  yearsOfService: number;
}

export interface SeveranceIncomeTaxResult {
  severancePay: number;
  serviceYearDeduction: number;
  taxBaseBeforeConversion: number;
  annualizedTaxBase: number;
  finalTax: number;
}

// 근속연수 공제
function getServiceYearDeduction(years: number): number {
  if (years <= 5) {
    return 1000000 * years;
  }
  if (years <= 10) {
    return 5000000 + 2000000 * (years - 5);
  }
  if (years <= 20) {
    return 15000000 + 2500000 * (years - 10);
  }
  return 40000000 + 3000000 * (years - 20);
}

// 퇴직소득 산출세액 계산
export function calculateSeveranceIncomeTax(input: SeveranceIncomeTaxInput): SeveranceIncomeTaxResult {
  const { severancePay, yearsOfService } = input;
  
  // 1. 근속연수 공제
  const serviceYearDeduction = getServiceYearDeduction(yearsOfService);
  
  // 2. 퇴직소득 과세표준 (환산 전)
  const taxBaseBeforeConversion = Math.max(0, severancePay - serviceYearDeduction);
  
  if (taxBaseBeforeConversion === 0 || yearsOfService === 0) {
    return {
      severancePay,
      serviceYearDeduction,
      taxBaseBeforeConversion: 0,
      annualizedTaxBase: 0,
      finalTax: 0,
    };
  }
  
  // 3. 과세표준 환산 (연환산)
  const annualizedTaxBase = taxBaseBeforeConversion / yearsOfService;
  
  // 4. 환산급여에 대한 산출세액
  const annualizedTax = getAnnualTax(annualizedTaxBase);
  
  // 5. 최종 산출세액
  const finalTax = annualizedTax * yearsOfService;

  return {
    severancePay,
    serviceYearDeduction,
    taxBaseBeforeConversion,
    annualizedTaxBase,
    finalTax: Math.floor(finalTax),
  };
}
