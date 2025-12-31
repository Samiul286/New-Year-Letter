import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Romantic royalty-free music
  const musicUrl = "/music.mp3";

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-2 px-4 py-2 bg-card/90 backdrop-blur-sm rounded-lg shadow-lg border border-border animate-fade-in-up whitespace-nowrap">
          <p className="text-sm text-foreground flex items-center gap-2">
            <Music size={14} className="text-primary" />
            Click to play romantic music
          </p>
        </div>
      )}
      <Button
        onClick={toggleMusic}
        size="icon"
        className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isPlaying 
            ? "bg-primary text-primary-foreground animate-pulse-glow" 
            : "bg-card text-foreground hover:bg-primary hover:text-primary-foreground"
        }`}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </Button>
      <audio ref={audioRef} src={musicUrl} loop />
    </div>
  );
};
