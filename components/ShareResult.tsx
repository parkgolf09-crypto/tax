import React from 'react';
import type { SocialLinkData } from '../types';
import { XIcon, ThreadsIcon, InstagramIcon, FacebookIcon, KakaoTalkIcon, BlogIcon, BandIcon, LineIcon } from './Icons';
import { isInTossApp, tossShareMessage, tossCopyText } from '../utils/toss';

interface ShareResultProps {
  resultText: string;
}

const socialLinks: SocialLinkData[] = [
    { id: 'x', name: 'X로 보내기', icon: <XIcon />, color: 'bg-[#000000]', hoverColor: 'hover:opacity-80' },
    { id: 'threads', name: '쓰레드로 보내기', icon: <ThreadsIcon />, color: 'bg-[#000000]', hoverColor: 'hover:opacity-80' },
    { id: 'instagram', name: '인스타로 보내기', icon: <InstagramIcon />, color: 'bg-gradient-to-br from-purple-400 via-pink-500 to-yellow-500', hoverColor: 'hover:opacity-80' },
    { id: 'facebook', name: '페이스북으로 보내기', icon: <FacebookIcon />, color: 'bg-[#1877F2]', hoverColor: 'hover:opacity-80' },
    { id: 'kakaotalk', name: '카톡으로 보내기', icon: <KakaoTalkIcon />, color: 'bg-[#FEE500]', hoverColor: 'hover:opacity-80' },
    { id: 'blog', name: '블로그로 보내기', icon: <BlogIcon />, color: 'bg-[#03C75A]', hoverColor: 'hover:opacity-80' },
    { id: 'band', name: '밴드로 보내기', icon: <BandIcon />, color: 'bg-[#212121]', hoverColor: 'hover:opacity-80' },
    { id: 'line', name: '라인으로 보내기', icon: <LineIcon />, color: 'bg-[#00B900]', hoverColor: 'hover:opacity-80' },
];

const ShareResult: React.FC<ShareResultProps> = ({ resultText }) => {
    const inToss = isInTossApp();

    // 토스 앱 안에서는 외부 SNS 링크 이동이 정책상 제한되므로
    // 네이티브 공유 시트 + 클립보드 복사만 제공한다.
    if (inToss) {
        const shareMessage = `${resultText}\n\n— 소득세 계산기 허브`;
        return (
            <div className="border-t border-gray-200 pt-4 mt-4">
                <p className="text-center text-sm font-semibold text-gray-700 mb-3">계산 결과 보내기</p>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={async () => {
                            const ok = await tossShareMessage(shareMessage);
                            if (!ok) alert('공유하기를 사용할 수 없습니다.');
                        }}
                        className="w-full bg-blue-600 text-white text-sm font-bold p-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        공유하기
                    </button>
                    <button
                        onClick={async () => {
                            const ok = await tossCopyText(`${resultText}\n\n소득세 계산기 허브`);
                            alert(ok ? '결과가 복사되었습니다.' : '복사에 실패했습니다.');
                        }}
                        className="w-full bg-gray-600 text-white text-sm font-bold p-3 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        복사하기
                    </button>
                </div>
            </div>
        );
    }

  const handleShare = async (id: string) => {
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const defaultTitle = document.title;
    const shareText = encodeURIComponent(`${resultText} | ${defaultTitle}`);
    const shareTextWithUrl = encodeURIComponent(`${resultText}\n\n계산기 바로가기: ${url}`);

    let shareUrl = '';

    switch (id) {
      case 'x':
        shareUrl = `https://twitter.com/intent/tweet?text=${shareTextWithUrl}`;
        break;
      case 'threads':
        shareUrl = `https://www.threads.net/intent/post?text=${shareTextWithUrl}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${shareText}`;
        break;
      case 'blog':
        shareUrl = `https://share.naver.com/web/shareView.nhn?url=${encodedUrl}&title=${shareText}`;
        break;
      case 'band':
        shareUrl = `https://band.us/plugin/share?body=${shareTextWithUrl}`;
        break;
      case 'line':
        shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${shareText}`;
        break;
      case 'kakaotalk':
        if (window.Kakao && window.Kakao.isInitialized()) {
          window.Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
              title: defaultTitle,
              description: resultText,
              // A representative image for the share content
              imageUrl: 'https://i.imgur.com/gfg2p6A.png',
              link: {
                mobileWebUrl: url,
                webUrl: url,
              },
            },
            buttons: [
              {
                title: '계산기 바로가기',
                link: {
                  mobileWebUrl: url,
                  webUrl: url,
                },
              },
            ],
          });
        } else {
            alert('카카오톡 공유를 활성화하려면 API 키 설정이 필요합니다.\n\n웹사이트 관리자에게 App.tsx 파일에 있는 \'YOUR_JAVASCRIPT_APP_KEY\'를 실제 키로 교체해달라고 요청하세요.');
        }
        return;
      case 'instagram':
        try {
          const textToCopy = `${resultText}\n\n#세금계산기 #재테크\n${url}`;
          await navigator.clipboard.writeText(textToCopy);
          alert('인스타그램 플랫폼 정책상 직접 공유는 지원되지 않습니다.\n\n계산 결과와 링크가 클립보드에 복사되었습니다. 인스타그램에 붙여넣기 해주세요.');
        } catch (err) {
          alert('클립보드 복사에 실패했습니다. 브라우저 설정을 확인해주세요.');
        }
        return;
      default:
        return;
    }
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  return (
    <div className="border-t border-gray-200 pt-4 mt-4">
      <p className="text-center text-sm font-semibold text-gray-700 mb-3">계산 결과 보내기</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {socialLinks.map((link) => (
          <button
            key={link.id}
            title={link.name}
            onClick={() => handleShare(link.id)}
            className={`w-full flex items-center justify-center gap-1.5 text-white text-xs sm:text-sm font-bold p-2 rounded-md transition-all duration-200 ease-in-out ${link.color} ${link.hoverColor}`}
          >
            {React.cloneElement(link.icon as React.ReactElement<{ className?: string }>, { className: "w-4 h-4 shrink-0" })}
            <span className="truncate">{link.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShareResult;