import { createClient } from '@sanity/client';

/**
 * Sanity 클라이언트 설정
 * 
 * 중요: 프론트엔드 코드에 쓰기 권한이 있는 API 토큰을 절대 노출해서는 안 됩니다.
 * 공개(public) 데이터셋의 읽기 전용 접근에는 토큰이 필요하지 않습니다.
 * 만약 데이터셋이 비공개(private)인 경우, Sanity 관리 대시보드에서
 * '읽기 전용' 토큰을 생성하고 호스팅 플랫폼의 환경 변수를 통해 제공해야 합니다.
 */
export const sanityClient = createClient({
  // Sanity 프로젝트 ID는 sanity.json 또는 sanity.io/manage에서 찾을 수 있습니다.
  projectId: '1imldot1',
  
  // 사용할 데이터셋의 이름입니다. 일반적으로 'production'을 사용합니다.
  dataset: 'production',
  
  // 최신 API 버전을 사용합니다.
  apiVersion: '2024-05-01',
  
  // 프로덕션 환경에서는 CDN을 사용하여 더 빠른 응답 속도를 얻는 것이 좋습니다.
  // 데이터를 항상 최신 상태로 유지해야 하는 경우 false로 설정할 수 있습니다.
  useCdn: true, 
});
