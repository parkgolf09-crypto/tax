
import React, { useState } from 'react';
import { createClient } from '@sanity/client';
import { scheduledPosts } from '../sanity/scheduledPosts';

const ScheduledPostUploader: React.FC = () => {
    const [token, setToken] = useState('');
    const [progress, setProgress] = useState({
        processed: 0,
        total: scheduledPosts.length,
        status: 'idle' as 'idle' | 'processing' | 'success' | 'error',
        error: '',
    });

    const handleUpload = async () => {
        if (!token.trim()) {
            setProgress(prev => ({ ...prev, status: 'error', error: 'Sanity API 토큰을 입력해주세요.' }));
            return;
        }

        setProgress(prev => ({ ...prev, status: 'processing', error: '', processed: 0 }));

        const client = createClient({
            projectId: '1imldot1',
            dataset: 'production',
            apiVersion: '2024-05-01',
            useCdn: false,
            token: token,
        });
        
        try {
            for (let i = 0; i < scheduledPosts.length; i++) {
                const post = scheduledPosts[i];
                // Check if post with this slug already exists to prevent duplicates
                const existing = await client.fetch(`*[_type == "post" && slug.current == $slug][0]`, { slug: post.slug.current });
                if (!existing) {
                    await client.create(post);
                }
                setProgress(prev => ({ ...prev, processed: i + 1 }));
            }
            setProgress(prev => ({ ...prev, status: 'success' }));
        } catch (err: any) {
            console.error("Sanity upload failed:", err);
            setProgress(prev => ({ ...prev, status: 'error', error: err.message || '업로드 중 알 수 없는 오류가 발생했습니다.' }));
        }
    };

    return (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-orange-800 mb-4">블로그 게시물 자동 예약 업로드</h2>
            <p className="text-orange-700 mb-4 text-sm">
                제공된 모든 블로그 글을 Sanity 데이터베이스에 업로드하고, 지정된 시간에 맞춰 자동으로 공개되도록 예약합니다.
                이 작업은 <strong className="font-semibold">단 한 번만</strong> 실행하면 됩니다.
            </p>

            <div className="mb-4">
                <label htmlFor="sanity-token" className="block text-sm font-semibold text-orange-800 mb-2">1. Sanity API 토큰 붙여넣기</label>
                <input
                    id="sanity-token"
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    className="w-full p-2 font-mono text-sm bg-white border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Sanity 쓰기(write) 권한 토큰을 여기에 입력하세요"
                />
            </div>
            
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 my-4 rounded-r-lg" role="alert">
                <p className="font-bold">중요 보안 경고!</p>
                <p className="text-sm">이 토큰은 모든 데이터를 수정할 수 있는 강력한 권한을 가집니다. 업로드가 완료된 후에는 <strong className="font-semibold">즉시 Sanity 관리 페이지에서 이 토큰을 삭제</strong>하여 계정을 안전하게 보호하세요.</p>
            </div>

            <button
                onClick={handleUpload}
                disabled={progress.status === 'processing'}
                className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-md hover:bg-orange-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400"
            >
                {progress.status === 'processing' ? `업로드 중... (${progress.processed}/${progress.total})` : '2. 게시물 업로드 시작'}
            </button>

            {progress.status === 'success' && (
                <p className="mt-4 text-center text-green-700 font-bold bg-green-100 p-3 rounded-md">
                    ✅ 모든 게시물이 성공적으로 업로드 및 예약되었습니다! 이제 Sanity 관리자 페이지에서 토큰을 삭제해주세요.
                </p>
            )}
            {progress.status === 'error' && (
                <p className="mt-4 text-center text-red-700 font-bold bg-red-100 p-3 rounded-md">
                    오류: {progress.error}
                </p>
            )}
        </div>
    );
};

export default ScheduledPostUploader;
