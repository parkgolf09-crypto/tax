export function calculateAnnualLeave(startDate: string): number {
    if (!startDate) return 0;

    const start = new Date(startDate);
    const now = new Date();
    
    // Invalid date check
    if (isNaN(start.getTime())) return 0;

    const yearsOfService = (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);

    if (yearsOfService < 1) {
        // 1년 미만: 1개월 개근 시 1일, 최대 11일
        // 월 계산을 더 정확하게
        let months = (now.getFullYear() - start.getFullYear()) * 12;
        months -= start.getMonth();
        months += now.getMonth();
        // 만약 현재 날짜가 입사일보다 전이라면 한 달을 뺍니다.
        if (now.getDate() < start.getDate()) {
            months--;
        }
        return Math.min(11, Math.max(0, months));
    }

    // 1년 이상: 기본 15일
    let leaveDays = 15;
    
    // 근속 연수(만)를 기준으로 계산
    const fullYearsOfService = Math.floor(yearsOfService);

    // 3년 이상부터 2년마다 1일씩 가산
    if (fullYearsOfService >= 3) {
        // (근속년수 - 1년) / 2 의 몫을 더함
        leaveDays += Math.floor((fullYearsOfService - 1) / 2);
    }
    
    // 최대 25일
    return Math.min(25, leaveDays);
}