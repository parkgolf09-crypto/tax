
import React, { useEffect } from 'react';

interface AdsensePlaceholderProps {
    isAdminMode: boolean;
    adSlot: string; // e.g., "6695242533"
    title?: string; // Optional title for admin mode
}

const AD_CLIENT = 'ca-pub-1178345861288953';

const AdUnit: React.FC<{ adSlot: string }> = ({ adSlot }) => {
  // AdSense code has been removed for the review process.
  return null;
};


const AdsensePlaceholder: React.FC<AdsensePlaceholderProps> = ({ isAdminMode, adSlot, title = "광고 표시 영역" }) => {
    
    if (!isAdminMode) {
        // In live mode, render the actual ad unit.
        return <AdUnit adSlot={adSlot} />;
    }

    const adCode = `<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="${AD_CLIENT}"
     data-ad-slot="${adSlot}"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`;

    // In admin mode, show the guide.
    return (
        <div className="bg-yellow-50 border-2 border-dashed border-yellow-400 rounded-lg p-4 my-4">
            <h4 className="text-sm font-bold text-yellow-800 mb-2 text-center">{title} (AdSense)</h4>
            <p className="text-xs text-yellow-700 mb-2">
                이 위치에 아래 광고가 표시됩니다. 라이브 모드에서는 이 안내 박스가 사라지고 실제 광고가 송출됩니다.
            </p>
            <textarea
                readOnly
                className="w-full p-2 font-mono text-xs bg-white border border-yellow-300 rounded-md focus:outline-none focus:ring-1 focus:ring-yellow-500"
                rows={7}
                value={adCode}
                onClick={(e) => (e.target as HTMLTextAreaElement).select()}
            />
        </div>
    );
};

export default AdsensePlaceholder;