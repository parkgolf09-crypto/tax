
import React from 'react';
import AdsensePlaceholder from './AdsensePlaceholder';

interface AdGridItemProps {
  isAdminMode: boolean;
  adSlot: string;
}

const AdGridItem: React.FC<AdGridItemProps> = ({ isAdminMode, adSlot }) => {
  // Only show the ad placeholder in admin mode. Render nothing in live mode for AdSense review.
  if (!isAdminMode) {
    return null;
  }

  return (
    <div className="group bg-gray-50 p-3 rounded-lg flex flex-col items-center justify-center aspect-square border border-gray-200 col-span-2 sm:col-span-4 md:col-span-2 lg:col-span-2 min-h-[120px]">
      <div className="w-full h-full flex items-center justify-center">
        <AdsensePlaceholder
          isAdminMode={isAdminMode}
          adSlot={adSlot}
          title="메뉴 중간 광고"
        />
      </div>
    </div>
  );
};

export default AdGridItem;