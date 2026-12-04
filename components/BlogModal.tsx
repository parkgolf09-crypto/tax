import React, { useState, useEffect, useRef } from 'react';
import { PortableText } from '@portabletext/react';
import { sanityClient } from '../sanity/client';
import { urlFor } from '../sanity/image';
import type { SanityPost } from '../types';
import { BackArrowIcon, CloseIcon } from './Icons';
import { isInTossApp } from '../utils/toss';

interface BlogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Sanity GROQ 쿼리:
// - _type이 'post'인 문서만 선택합니다.
// - publishedAt 필드가 현재 시간(now())보다 이전인 (이미 발행된) 문서만 필터링합니다.
// - publishedAt 필드를 기준으로 내림차순(최신순)으로 정렬합니다.
const PUBLISHED_POSTS_QUERY = `
  *[_type == "post" && publishedAt < now()] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage,
    excerpt,
    body,
    publishedAt
  }
`;

const BlogModal: React.FC<BlogModalProps> = ({ isOpen, onClose }) => {
  const [posts, setPosts] = useState<SanityPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<SanityPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      setError(false);
      setSelectedPost(null); // Reset post selection when modal opens
      
      sanityClient.fetch<SanityPost[]>(PUBLISHED_POSTS_QUERY)
        .then((data) => {
          setPosts(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch posts from Sanity:", err);
          setError(true);
          setLoading(false);
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackToList = () => {
      setSelectedPost(null);
  }

  const inToss = isInTossApp();

  const portableTextComponents = {
    types: {
      image: ({ value }: { value: any }) => (
        <img 
          src={urlFor(value).width(800).auto('format').url()} 
          alt={value.alt || 'Blog post image'}
          className="my-6 rounded-lg shadow-md"
        />
      ),
    },
    // 토스 앱 안에서는 외부 링크 정책상 본문 하이퍼링크를 일반 텍스트로 내린다
    marks: inToss
      ? {
          link: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
        }
      : undefined,
  };

  const renderContent = () => {
    if (loading) {
      return <div className="text-center p-10">로딩 중...</div>;
    }

    if (error) {
      return (
        <div className="p-6 text-center text-red-600 bg-red-50 rounded-lg m-4">
            <h3 className="font-bold text-lg mb-2">블로그 글을 불러올 수 없습니다.</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
                Sanity 프로젝트의 <strong className="font-semibold">CORS 설정</strong>을 확인해야 합니다.
                <br />
                아래 주소를 복사하여 Sanity 설정 페이지의 'CORS origins'에 추가해주세요.
            </p>
             <div className="my-3">
                <code className="bg-gray-200 text-gray-800 font-mono p-2 rounded-md text-sm select-all">
                    {window.location.origin}
                </code>
            </div>
            {!inToss && (
            <a 
              href="https://www.sanity.io/organizations/o5yBW0nVV/project/1imldot1/api" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Sanity API 설정 바로가기
            </a>
            )}
        </div>
      );
    }
    
    if (selectedPost) {
        return (
            <div className="p-4 sm:p-6 md:p-8">
                {selectedPost.mainImage && (
                    <img
                        src={urlFor(selectedPost.mainImage).width(1200).height(600).url()}
                        alt={selectedPost.title}
                        className="w-full h-48 sm:h-64 object-cover rounded-xl mb-6"
                    />
                )}
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">{selectedPost.title}</h2>
                <p className="text-sm text-gray-500 mb-6">
                    {new Date(selectedPost.publishedAt).toLocaleDateString('ko-KR')}
                </p>
                <div className="prose max-w-none">
                    <PortableText value={selectedPost.body} components={portableTextComponents} />
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-6 space-y-4">
            {posts.length > 0 ? (
                 posts.map(post => (
                    <div
                        key={post._id}
                        onClick={() => setSelectedPost(post)}
                        className="group flex flex-col sm:flex-row items-center gap-4 p-4 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                    >
                       {post.mainImage && (
                           <img 
                                src={urlFor(post.mainImage).width(200).height(200).fit('crop').url()} 
                                alt={post.title}
                                className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-md flex-shrink-0"
                           />
                       )}
                       <div className="flex-grow text-center sm:text-left">
                            <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600">{post.title}</h3>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.excerpt || '내용 미리보기 없음'}</p>
                            <p className="text-xs text-gray-400 mt-2">{new Date(post.publishedAt).toLocaleDateString('ko-KR')}</p>
                       </div>
                    </div>
                ))
            ) : (
                <div className="text-center p-10 text-gray-500">
                    게시된 글이 없습니다.
                </div>
            )}
        </div>
    );
  };
  
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-end sm:items-center p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-title"
    >
      <div 
        ref={modalRef}
        className="bg-white shadow-2xl w-full sm:max-w-4xl h-[100dvh] sm:h-[90vh] relative animate-fade-in-up flex flex-col rounded-none sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10 rounded-t-xl">
           {selectedPost ? (
                <button 
                    onClick={handleBackToList}
                    className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors px-3 py-1.5 rounded-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    aria-label="목록으로 돌아가기"
                >
                    <BackArrowIcon />
                    목록으로
                </button>
           ) : (
                <h2 id="blog-title" className="text-lg font-bold text-[#2a3b4d]">블로그</h2>
           )}
          <button 
            onClick={onClose} 
            className="p-2 text-gray-500 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="닫기"
          >
            <CloseIcon />
          </button>
        </header>
        <main className="overflow-y-auto">
          {renderContent()}
        </main>
      </div>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
        .prose { max-width: 65ch; margin-left: auto; margin-right: auto; }
        .prose h1, .prose h2, .prose h3 { font-weight: 700; }
        .prose p { margin-top: 1.25em; margin-bottom: 1.25em; }
        .prose a { color: #2563eb; text-decoration: underline; }
        .prose blockquote { border-left-color: #e5e7eb; }
        .prose ul > li::before { background-color: #6b7280; }
        .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;  
            overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default BlogModal;