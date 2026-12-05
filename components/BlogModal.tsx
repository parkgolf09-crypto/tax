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
  category?: string;
  excerpt: string;
  sections: { h: string; ps: string[] }[];
}

const allPosts = posts as BlogPost[];
const categories = [...new Set(allPosts.map((p) => p.category).filter(Boolean))] as string[];

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return `${y}년 ${Number(m)}월 ${Number(d)}일`;
};

const BlogModal: React.FC<BlogModalProps> = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSelected(null);
      setCategory(null);
    }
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
          <p className="text-xs text-gray-500 mb-2">{formatDate(post.date)}{post.category ? ` · ${post.category}` : ''}</p>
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
          <p className="text-sm text-gray-500 mb-2">세금·급여 계산에 도움이 되는 실무 가이드를 연재합니다.</p>
          <div className="flex flex-wrap gap-2 mb-3">
            <button
              type="button"
              onClick={() => setCategory(null)}
              className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-colors ${category === null ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
            >
              전체
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(category === c ? null : c)}
                className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-colors ${category === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
              >
                {c}
              </button>
            ))}
          </div>
          {allPosts.filter((p) => !category || p.category === category).map((p) => (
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
                  <span className="flex items-center gap-2">
                    <span className="block text-[15px] font-bold text-gray-900 leading-snug">{p.title}</span>
                    {p.category && <span className="shrink-0 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-2 py-0.5">{p.category}</span>}
                  </span>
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
