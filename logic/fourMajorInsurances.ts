
export interface InsuranceBreakdown {
    label: string;
    employee: number;
    employer: number;
}

export interface FourMajorInsurancesResult {
  breakdown: {
    nationalPension: InsuranceBreakdown;
    healthInsurance: InsuranceBreakdown;
    longTermCare: InsuranceBreakdown;
    employmentInsurance: InsuranceBreakdown;
  },
  totals: {
    employee: number;
    employer: number;
  }
}

export function calculateFourMajorInsurances(monthlySalary: number): FourMajorInsurancesResult {
    // 국민연금 (National Pension) - 9% total (2024년 7월 기준)
    const pensionBase = Math.max(390000, Math.min(monthlySalary, 6170000));
    const nationalPensionEmployee = Math.floor((pensionBase * 0.045) / 10) * 10;
    const nationalPensionEmployer = Math.floor((pensionBase * 0.045) / 10) * 10;

    // 건강보험 (Health Insurance) - 7.09% total
    const healthInsuranceEmployee = Math.floor((monthlySalary * 0.03545) / 10) * 10;
    const healthInsuranceEmployer = Math.floor((monthlySalary * 0.03545) / 10) * 10;

    // 장기요양보험 (Long-term Care Insurance) - 12.95% of Health Insurance
    const longTermCareEmployee = Math.floor((healthInsuranceEmployee * 0.1295) / 10) * 10;
    const longTermCareEmployer = Math.floor((healthInsuranceEmployer * 0.1295) / 10) * 10;
    
    // 고용보험 (Employment Insurance) - 0.9% employee, rates vary for employer
    const employmentInsuranceEmployee = Math.floor((monthlySalary * 0.009) / 10) * 10;
    // Employer rate depends on company size, using a common rate of 1.15% (0.9% + 0.25%)
    const employmentInsuranceEmployer = Math.floor((monthlySalary * 0.0115) / 10) * 10;

    const totalEmployee = nationalPensionEmployee + healthInsuranceEmployee + longTermCareEmployee + employmentInsuranceEmployee;
    const totalEmployer = nationalPensionEmployer + healthInsuranceEmployer + longTermCareEmployer + employmentInsuranceEmployer;

    return {
        breakdown: {
            nationalPension: { label: '국민연금', employee: nationalPensionEmployee, employer: nationalPensionEmployer },
            healthInsurance: { label: '건강보험', employee: healthInsuranceEmployee, employer: healthInsuranceEmployer },
            longTermCare: { label: '장기요양', employee: longTermCareEmployee, employer: longTermCareEmployer },
            employmentInsurance: { label: '고용보험', employee: employmentInsuranceEmployee, employer: employmentInsuranceEmployer },
        },
        totals: {
            employee: totalEmployee,
            employer: totalEmployer,
        }
    }
}