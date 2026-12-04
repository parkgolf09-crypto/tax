import React, { useEffect, useRef, useState } from 'react';
import hooks from '../tts-hooks.json';

interface HookAudioButtonProps {
  hookId: string;
  className?: string;
}

const MUTE_KEY = 'taxhub-tts-muted';

/**
 * 계산기별 Gemini TTS 후킹 멘트 재생 버튼.
 * - 최초 1회만 자동 재생을 시도한다(웹뷰 정책상 차단되면 무시).
 * - localStorage의 mute 설정을 따른다.
 */
const HookAudioButton: React.FC<HookAudioButtonProps> = ({ hookId, className = '' }) => {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(() => {
    try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; }
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playedOnce = useRef(false);

  const entry = (hooks as Record<string, { file: string; title: string }>)[hookId];

  useEffect(() => {
    return () => { audioRef.current?.pause(); };
  }, [hookId]);

  // 계산기 진입 시 첫 1회 자동 재생 시도 (사용자 제스처 없이 차단되면 조용히 실패)
  useEffect(() => {
    if (!entry || playedOnce.current || muted) return;
    playedOnce.current = true;
    const audio = new Audio(`/audio/${entry.file}`);
    audioRef.current = audio;
    audio.onended = () => setPlaying(false);
    audio.play().then(() => setPlaying(true)).catch(() => {});
  }, [entry, muted]);

  if (!entry) return null;

  const toggle = async () => {
    if (muted) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(`/audio/${entry.file}`);
      audioRef.current.onended = () => setPlaying(false);
    }
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    try { localStorage.setItem(MUTE_KEY, next ? '1' : '0'); } catch {}
    if (next) {
      audioRef.current?.pause();
      setPlaying(false);
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? '후킹 멘트 일시정지' : '후킹 멘트 듣기'}
        className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full border transition-colors ${
          playing
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'
        }`}
      >
        {playing ? (
          <span className="flex items-end gap-[2px] h-3.5" aria-hidden>
            <span className="w-[3px] bg-white rounded-sm animate-pulse" style={{ height: '60%' }} />
            <span className="w-[3px] bg-white rounded-sm animate-pulse" style={{ height: '100%', animationDelay: '0.15s' }} />
            <span className="w-[3px] bg-white rounded-sm animate-pulse" style={{ height: '45%', animationDelay: '0.3s' }} />
          </span>
        ) : (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
          </svg>
        )}
        {playing ? '듣는 중' : '멘트 듣기'}
      </button>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? 'TTS 켜기' : 'TTS 끄기'}
        className="text-gray-400 hover:text-gray-600 p-1"
        title={muted ? '멘트 음성 켜기' : '멘트 음성 끄기'}
      >
        {muted ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7z" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
          </svg>
        )}
      </button>
    </span>
  );
};

export default HookAudioButton;
