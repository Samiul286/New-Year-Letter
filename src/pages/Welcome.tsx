import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Confetti } from "@/components/Confetti";
import { Sparkles as SparkleEffect } from "@/components/Sparkles";

const Welcome = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    // Trigger confetti after a short delay for New Year celebration
    const timer = setTimeout(() => setShowConfetti(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    setIsEntering(true);
    setTimeout(() => navigate("/letters"), 800);
  };

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      <SparkleEffect />
      <Confetti active={showConfetti} />
      <MusicPlayer />

      <div 
        className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 transition-all duration-700 ${
          isEntering ? "opacity-0 scale-110" : "opacity-100 scale-100"
        }`}
      >
        {/* Main Content */}
        <div className="text-center space-y-8 max-w-2xl mx-auto">
          {/* Year Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-lg animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-elegant text-lg text-foreground">Happy New Year</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>

          {/* Year */}
          <h1 
            className="font-romantic text-8xl md:text-9xl text-primary text-shadow-romantic animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            2026
          </h1>

          {/* Heart Divider */}
          <div 
            className="flex items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
            <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          {/* Greeting */}
          <div 
            className="space-y-4 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <p className="font-elegant text-2xl md:text-3xl text-muted-foreground">
              To My Dearest
            </p>
            <h2 className="font-romantic text-6xl md:text-7xl romantic-gradient-text">
              Israt
            </h2>
          </div>

          {/* Message */}
          <p 
            className="font-serif text-lg md:text-xl text-muted-foreground max-w-md mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            A special gift filled with love, memories, and wishes for our beautiful journey together into the new year.
          </p>

          {/* Enter Button */}
          <div 
            className="pt-8 animate-fade-in-up"
            style={{ animationDelay: "1s" }}
          >
            <Button
              onClick={handleEnter}
              size="lg"
              className="group relative px-10 py-6 text-lg font-elegant rounded-full bg-primary text-primary-foreground hover:bg-accent transition-all duration-300 animate-pulse-glow"
            >
              <span className="flex items-center gap-3">
                <Heart className="w-5 h-5 fill-current" />
                Enter with Love
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground/60">
          <Heart className="w-4 h-4 fill-current" />
          <span className="font-elegant text-sm">Made with love</span>
          <Heart className="w-4 h-4 fill-current" />
        </div>
      </div>
    </div>
  );
};

export default Welcome;
