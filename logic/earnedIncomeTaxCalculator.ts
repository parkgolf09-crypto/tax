import { getEarnedIncomeDeduction, getAnnualTax } from './salaryCalculator';

export interface EarnedIncomeTaxResult {
  annualTax: number;
  taxBase: number;
}

export function calculateEarnedIncomeTax(annualSalaryInManWon: number, numDependents: number): EarnedIncomeTaxResult {
    if (!annualSalaryInManWon || annualSalaryInManWon <= 0) {
        return { annualTax: 0, taxBase: 0 };
    }

    const annualSalary = annualSalaryInManWon * 10000;
    const monthlySalary = annualSalary / 12;

    // Insurance deductions are required to calculate the tax base accurately.
    const pensionBase = Math.max(370000, Math.min(monthlySalary, 5535000));
    const nationalPension = Math.floor((pensionBase * 0.045) / 10) * 10;
    const healthInsurance = Math.floor((monthlySalary * 0.03545) / 10) * 10;
    const longTermCare = Math.floor((healthInsurance * 0.1295) / 10) * 10;
    const employmentInsurance = Math.floor((monthlySalary * 0.009) / 10) * 10;
    const insuranceDeductions = (nationalPension + healthInsurance + longTermCare + employmentInsurance) * 12;
    
    const earnedIncomeDeduction = getEarnedIncomeDeduction(annualSalary);
    const personalDeduction = numDependents * 1500000;
    
    const taxBase = Math.max(0, annualSalary - earnedIncomeDeduction - personalDeduction - insuranceDeductions);
    const annualTax = getAnnualTax(taxBase);

    return {
        annualTax: Math.max(0, annualTax),
        taxBase,
    };
}
