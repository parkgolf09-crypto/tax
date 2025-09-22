import React from 'react';

interface NewsletterPlaceholderProps {
    isAdminMode: boolean;
}

const newsletterCode = `<div id="mc_embed_signup">
    <form action="https://YOUR_MAILCHIMP_URL" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" class="validate" target="_blank">
        <div id="mc_embed_signup_scroll">
            <input type="email" value="" name="EMAIL" class="email" id="mce-EMAIL" placeholder="이메일 주소" required>
            <div style="position: absolute; left: -5000px;" aria-hidden="true">
                <input type="text" name="b_XXXXX_XXXXX" tabindex="-1" value="">
            </div>
            <input type="submit" value="구독" name="subscribe" id="mc-embedded-subscribe" class="button">
        </div>
    </form>
</div>`;

const NewsletterPlaceholder: React.FC<NewsletterPlaceholderProps> = ({ isAdminMode }) => {
     if (!isAdminMode) {
        // In live mode, render an empty div that can be targeted for script injection.
        return <div id="newsletter-slot" className="newsletter-slot-container my-4"></div>;
    }
    
    // In admin mode, show the guide.
    return (
        <div className="bg-green-50 border-2 border-dashed border-green-400 rounded-lg p-4 my-4">
            <h4 className="text-sm font-bold text-green-800 mb-2 text-center">뉴스레터 구독 유도</h4>
             <p className="text-xs text-green-700 mb-2">
                이 영역에 뉴스레터 구독 폼(예: Mailchimp) 코드를 삽입하여 이메일 목록을 구축할 수 있습니다. (라이브 모드에서는 이 박스가 사라지고 <code className="bg-green-100 text-green-900 p-1 rounded text-[10px]">#newsletter-slot</code> ID를 가진 빈 공간이 생성됩니다.)
            </p>
             <textarea
                readOnly
                className="w-full p-2 font-mono text-xs bg-white border border-green-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-500"
                rows={7}
                value={newsletterCode}
                onClick={(e) => (e.target as HTMLTextAreaElement).select()}
            />
        </div>
    );
};

export default NewsletterPlaceholder;