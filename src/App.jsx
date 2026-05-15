import React, { useState, useRef, useEffect } from 'react';
import { songs } from './data/songs';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // Detik yang jalan
  const [duration, setDuration] = useState(0);      // Total durasi lagu
  const audioRef = useRef(null);

  const currentSong = songs[currentIndex];

  // Fungsi format detik ke menit (00:00)
  const formatTime = (time) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Update waktu pas lagu jalan
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  // Ambil durasi pas lagu berhasil diload
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Fungsi buat geser lagu (Seek)
  const handleSeek = (e) => {
    const seekTime = e.target.value;
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(false);
  };

  const prevSong = () => {
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-center mb-6">
          <audio 
            ref={audioRef} 
            src={currentSong.src} 
            onTimeUpdate={handleTimeUpdate} 
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={nextSong} 
          />
          
          <div className={`w-52 h-52 mx-auto rounded-full shadow-lg mb-6 overflow-hidden border-4 border-white/30 transition-transform duration-500 ${isPlaying ? 'animate-spin-slow' : ''}`}>
            <img src={currentSong.cover} alt="Cover" className="w-full h-full object-cover" />
          </div>

          <h2 className="text-2xl font-bold truncate">{currentSong.title}</h2>
          <p className="text-gray-400 mb-4">{currentSong.artist}</p>

          {/* --- BAGIAN SEEKBAR & TIMER --- */}
          <div className="mb-6">
            <input 
              type="range" 
              min="0" 
              max={duration} 
              value={currentTime} 
              onChange={handleSeek}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          {/* ---------------------------- */}

          <div className="flex items-center justify-center gap-10">
            <button onClick={prevSong} className="text-2xl hover:text-purple-400">⏮</button>
            <button onClick={togglePlay} className="w-16 h-16 bg-white text-slate-900 rounded-full flex items-center justify-center text-2xl shadow-xl">
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button onClick={nextSong} className="text-2xl hover:text-purple-400">⏭</button>
          </div>
        </div>

        {/* Playlist Section tetap sama... */}
      </div>
    </div>
  );
}

export default App;