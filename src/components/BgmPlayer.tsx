import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Square, Music, Film, Volume2, VolumeX, Sparkles, AlertCircle } from 'lucide-react';

export default function BgmPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<'mp3' | 'mp4'>('mp3');
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [showVideoWindow, setShowVideoWindow] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Fallback URLs for demo if the uploaded files are empty/corrupt
  const fallbackMp3 = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  const fallbackMp4 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  const currentAudioSrc = useFallback ? fallbackMp3 : "/bgm.mp3";
  const currentVideoSrc = useFallback ? fallbackMp4 : "/bgm.mp4";

  // Equalizer visual bars
  const [eqHeights, setEqHeights] = useState<number[]>([4, 4, 4, 4, 4]);

  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      const updateEq = () => {
        setEqHeights(Array.from({ length: 4 }, () => Math.floor(Math.random() * 8) + 2));
        animId = requestAnimationFrame(updateEq);
      };
      animId = requestAnimationFrame(updateEq);
    } else {
      setEqHeights([3, 3, 3, 3]);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Synchronize play/pause state
  const handlePlay = async () => {
    try {
      setHasError(false);
      if (mode === 'mp3') {
        if (videoRef.current) {
          videoRef.current.pause();
        }
        if (audioRef.current) {
          audioRef.current.volume = isMuted ? 0 : volume;
          await audioRef.current.play();
        }
      } else {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        if (videoRef.current) {
          videoRef.current.volume = isMuted ? 0 : volume;
          await videoRef.current.play();
          setShowVideoWindow(true);
        }
      }
      setIsPlaying(true);
    } catch (err) {
      console.error("Playback failed: ", err);
      setHasError(true);
      // Automatically suggest fallback if the user file is empty (which causes error)
      if (!useFallback) {
        setUseFallback(true);
      }
    }
  };

  const handlePause = () => {
    if (audioRef.current) audioRef.current.pause();
    if (videoRef.current) videoRef.current.pause();
    setIsPlaying(false);
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setShowVideoWindow(false);
  };

  // Sync state changes when mode changes
  useEffect(() => {
    handleStop();
  }, [mode, useFallback]);

  // Sync volume changes
  useEffect(() => {
    const currentVol = isMuted ? 0 : volume;
    if (audioRef.current) audioRef.current.volume = currentVol;
    if (videoRef.current) videoRef.current.volume = currentVol;
  }, [volume, isMuted]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={currentAudioSrc}
        loop
        onError={() => {
          if (!useFallback) {
            setHasError(true);
            setUseFallback(true);
          }
        }}
      />

      {/* Main Control Panel Widget */}
      <div className="flex items-center bg-slate-950/90 hover:bg-slate-950 border border-blue-900/30 rounded-full px-2 py-1 shadow-md shadow-blue-950/25 gap-2 text-white transition-all duration-300">
        {/* Equalizer or Icon */}
        <div className="flex items-center gap-1 px-0.5">
          {isPlaying ? (
            <div className="flex items-end gap-[1.5px] h-3 w-4">
              {eqHeights.map((height, idx) => (
                <span
                  key={idx}
                  className="w-[1.5px] bg-blue-400 transition-all duration-150 rounded-t"
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
          ) : (
            mode === 'mp3' ? (
              <Music className="h-3 w-3 text-blue-400 animate-pulse" />
            ) : (
              <Film className="h-3 w-3 text-indigo-400 animate-pulse" />
            )
          )}
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-900 border border-slate-800 rounded-full p-[1px] text-[8px] font-extrabold">
          <button
            onClick={() => setMode('mp3')}
            className={`px-1.5 py-0.5 rounded-full transition-all duration-150 ${
              mode === 'mp3' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            MP3
          </button>
          <button
            onClick={() => setMode('mp4')}
            className={`px-1.5 py-0.5 rounded-full transition-all duration-150 ${
              mode === 'mp4' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            MP4
          </button>
        </div>

        {/* Primary Buttons */}
        <div className="flex items-center gap-0.5 border-l border-slate-850 pl-1.5">
          {isPlaying ? (
            <button
              onClick={handlePause}
              className="p-0.5 hover:bg-slate-800 rounded-full text-blue-400 hover:text-blue-300 transition-colors"
              title="일시정지"
            >
              <Pause className="h-3 w-3 fill-current" />
            </button>
          ) : (
            <button
              onClick={handlePlay}
              className="p-0.5 hover:bg-slate-800 rounded-full text-emerald-400 hover:text-emerald-300 transition-colors"
              title="재생"
            >
              <Play className="h-3 w-3 fill-current" />
            </button>
          )}

          <button
            onClick={handleStop}
            className="p-0.5 hover:bg-slate-800 rounded-full text-red-400 hover:text-red-300 transition-colors"
            title="정지"
          >
            <Square className="h-3 w-3 fill-current" />
          </button>
        </div>

        {/* Volume slider popover control */}
        <div className="flex items-center gap-0.5 border-l border-slate-850 pl-1.5">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-0.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3 w-3 text-red-400" />
            ) : (
              <Volume2 className="h-3 w-3 text-slate-300" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-10 h-[2px] bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
            title={`볼륨: ${Math.round(volume * 100)}%`}
          />
        </div>

        {/* Fallback Mode Toggle Indicator */}
        <button
          onClick={() => setUseFallback(!useFallback)}
          className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-extrabold border transition-all ${
            useFallback
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}
          title={
            useFallback
              ? "현재 테스트용 대체 음원을 재생 중입니다. 클릭하면 업로드한 파일로 전환합니다."
              : "현재 업로드된 bgm 파일을 재생 중입니다. 클릭하여 대체 음원을 재생해 보세요."
          }
        >
          <Sparkles className="h-2 w-2" />
          <span>{useFallback ? "샘플" : "파일"}</span>
        </button>
      </div>

      {/* Floating Mini Video Window for MP4 playback */}
      {showVideoWindow && mode === 'mp4' && (
        <div className="fixed bottom-6 right-6 z-[100] w-72 bg-slate-950 rounded-xl border border-indigo-900/50 shadow-2xl overflow-hidden animate-fadeIn text-white">
          <div className="bg-slate-900/90 px-3 py-2 flex items-center justify-between border-b border-indigo-950 text-xs">
            <span className="font-bold text-indigo-400 flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5" />
              <span>BGM VIDEO PLAYER</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setUseFallback(!useFallback)}
                className="text-[9px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded font-bold"
              >
                {useFallback ? "내파일로" : "샘플로"}
              </button>
              <button
                onClick={() => setShowVideoWindow(false)}
                className="hover:text-red-400 font-bold px-1"
                title="비디오 창 닫기"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="relative aspect-video bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src={currentVideoSrc}
              loop
              className="w-full h-full object-contain"
              playsInline
              onClick={() => {
                if (isPlaying) {
                  handlePause();
                } else {
                  handlePlay();
                }
              }}
              onError={() => {
                if (!useFallback) {
                  setUseFallback(true);
                }
              }}
            />
            {hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 p-4 text-center">
                <AlertCircle className="h-6 w-6 text-amber-500 mb-1" />
                <p className="text-[11px] text-slate-300">업로드된 동영상이 비어 있습니다.</p>
                <p className="text-[10px] text-amber-400 mt-1 font-bold">대체 비디오 재생 중...</p>
              </div>
            )}
          </div>
          <div className="p-2.5 bg-slate-900/90 text-[11px] text-slate-400 flex justify-between items-center">
            <span>{useFallback ? "샘플 동영상 비디오 재생" : "사용자 업로드 bgm.mp4"}</span>
            <button
              onClick={handleStop}
              className="text-red-400 hover:text-red-300 font-bold"
            >
              종료
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
