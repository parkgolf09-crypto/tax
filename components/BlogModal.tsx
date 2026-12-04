import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from '@phosphor-icons/react';
import InfoModal from './InfoModal';
import posts from '../content/blogPosts.json';

interface BlogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  sections: { h: string; ps: string[] }[];
}

const allPosts = posts as BlogPost[];

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return `${y}년 ${Number(m)}월 ${Number(d)}일`;
};

const BlogModal: React.FC<BlogModalProps> = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) setSelected(null);
  }, [isOpen]);

  const post = allPosts.find((p) => p.slug === selected) || null;

  return (
    <InfoModal isOpen={isOpen} onClose={onClose} title={post ? post.title : '블로그'}>
      {post ? (
        <article className="space-y-6">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft size={16} weight="bold" /> 목록으로
          </button>
          <p className="text-sm text-gray-500">{formatDate(post.date)}</p>
          {post.sections.map((s, i) => (
            <section key={i}>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.h}</h3>
              {s.ps.map((p, j) => (
                <p key={j} className="text-[15px] leading-relaxed text-gray-700 mb-3">{p}</p>
              ))}
            </section>
          ))}
        </article>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-gray-500 mb-4">세금·급여 계산에 도움이 되는 실무 가이드를 연재합니다.</p>
          {allPosts.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setSelected(p.slug)}
              className="w-full text-left bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl p-4 transition-colors"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <BookOpen size={18} weight="bold" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[15px] font-bold text-gray-900 leading-snug">{p.title}</span>
                  <span className="block text-xs text-gray-400 mt-1">{formatDate(p.date)}</span>
                  <span className="block text-sm text-gray-600 mt-1.5 leading-relaxed">{p.excerpt}</span>
                </span>
                <ArrowRight size={16} weight="bold" className="mt-1 shrink-0 text-gray-300" />
              </div>
            </button>
          ))}
        </div>
      )}
    </InfoModal>
  );
};

export default BlogModal;
