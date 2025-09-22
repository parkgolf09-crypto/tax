import React from 'react';

interface EmbedInstructionsProps {
    isAdminMode: boolean; // Prop is kept for clarity but visibility is controlled by parent
}

const EmbedInstructions: React.FC<EmbedInstructionsProps> = () => {
    const embedCode = `<div id="root"></div>
<script type="module" src="https://your-domain.com/index.tsx"></script>
`;

    return (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">웹사이트에 계산기 허브 추가하기 (Embedding Guide)</h2>
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">1. 관리자 모드와 라이브 모드</h3>
                <p className="text-blue-700 mb-2">
                    이 계산기 허브는 두 가지 모드를 지원하여 광고 설정과 관리를 용이하게 합니다.
                </p>
                <ul className="list-disc list-inside text-blue-700 space-y-1">
                    <li><b>관리자 모드 (현재):</b> URL 끝에 <code className="bg-blue-100 p-1 rounded">?admin=true</code>를 추가하면 광고 및 뉴스레터 코드 삽입 위치를 안내하는 <span className="font-bold">가이드 박스</span>가 표시됩니다.</li>
                    <li><b>라이브 모드 (방문자용):</b> 일반 URL로 접속 시, 가이드 박스가 사라지고 광고가 표시될 <span className="font-bold">빈 공간 (Ad Slot)</span>이 생성됩니다.</li>
                </ul>
            </div>
            
            <div className="mb-6">
                <label htmlFor="embed-code" className="block text-sm font-semibold text-blue-800 mb-2">2. 코드 복사하기</label>
                <textarea
                    id="embed-code"
                    readOnly
                    className="w-full p-3 font-mono text-sm bg-white border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    value={embedCode}
                    onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                />
                 <p className="text-xs text-blue-600 mt-1">
                    참고: <code className="bg-blue-100 p-1 rounded">https://your-domain.com/index.tsx</code> 부분은 Netlify 등에 호스팅한 후 얻은 실제 파일 URL 경로로 변경해야 합니다.
                </p>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">3. 워드프레스에 적용 및 광고 삽입 방법</h3>
                <ol className="list-decimal list-inside text-blue-700 space-y-2">
                    <li>워드프레스 관리자 페이지에서 글 또는 페이지 편집 화면으로 이동합니다.</li>
                    <li>블록 추가(+) 버튼을 클릭하고 <code className="bg-blue-100 p-1 rounded">'사용자 정의 HTML'</code> 블록을 검색하여 위 코드를 붙여넣습니다.</li>
                    <li>페이지를 저장하고 라이브 모드(일반 URL)로 접속하여 광고가 들어갈 빈 공간을 확인합니다.</li>
                    <li><code className="bg-blue-100 p-1 rounded">Ad Inserter</code> 같은 광고 관리 플러그인을 사용하여 각 Ad Slot의 ID (<code className="bg-blue-100 p-1 rounded">#adsense-top-slot-salary</code> 등)에 광고 코드를 삽입합니다.</li>
                </ol>
            </div>
        </div>
    );
};

export default EmbedInstructions;
