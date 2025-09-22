// 통상임금
export interface OrdinaryWageInput {
    basicSalary: number;
    fixedAllowances: number;
}

export function calculateOrdinaryWage(input: OrdinaryWageInput): number {
    return input.basicSalary + input.fixedAllowances;
}

// 평균임금
export interface AverageWageInput {
    last3MonthsSalaries: [number, number, number];
    daysInLast3Months: [number, number, number];
    annualBonus: number;
    annualLeaveAllowance: number;
}

export function calculateAverageWage(input: AverageWageInput): number {
    const total3MonthSalary = input.last3MonthsSalaries.reduce((a, b) => a + b, 0);
    const totalDays = input.daysInLast3Months.reduce((a, b) => a + b, 0);

    if (totalDays === 0) return 0;

    const bonusFor3Months = (input.annualBonus / 12) * 3;
    const annualLeaveFor3Months = (input.annualLeaveAllowance / 12) * 3;

    const totalWagesForAvg = total3MonthSalary + bonusFor3Months + annualLeaveFor3Months;

    return totalWagesForAvg / totalDays;
}
