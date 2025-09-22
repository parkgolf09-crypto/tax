// 휴업수당
export function calculateShutdownAllowance(averageDailyWage: number, shutdownDays: number): number {
    if (averageDailyWage <= 0 || shutdownDays <= 0) return 0;
    return (averageDailyWage * 0.7) * shutdownDays;
}

// 해고예고수당
export function calculateDismissalNoticeAllowance(dailyWage: number, wageType: 'ordinary' | 'average'): number {
    if (dailyWage <= 0) return 0;
    return dailyWage * 30;
}

// 연차수당
export function calculateAnnualLeaveAllowance(unusedDays: number, dailyOrdinaryWage: number): number {
    if (unusedDays <= 0 || dailyOrdinaryWage <= 0) return 0;
    return unusedDays * dailyOrdinaryWage;
}

// 주휴수당
export function calculateWeeklyHolidayAllowance(hourlyWage: number, hoursPerWeek: number): number {
    if (hourlyWage <= 0 || hoursPerWeek < 15) return 0;
    // 주휴수당은 주 40시간을 한도로 계산합니다.
    const effectiveHours = Math.min(hoursPerWeek, 40);
    return (effectiveHours / 40) * 8 * hourlyWage;
}