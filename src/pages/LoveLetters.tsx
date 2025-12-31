import { useState } from "react";
import { Heart, Mail, MailOpen, ArrowLeft, ArrowRight, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MusicPlayer } from "@/components/MusicPlayer";

interface LoveLetter {
  id: number;
  title: string;
  date: string;
  content: string;
}

const loveLetters: LoveLetter[] = [
  {
    id: 1,
    title: "My First Letter to You",
    date: "January 1, 2026",
    content: `My Dearest Israt,

As the clock struck midnight and the new year began, my first thought was of you. In this beautiful moment of new beginnings, I want you to know that every second spent with you has been a precious gift.

You are my sunshine on cloudy days, my calm in the storm, and the reason my heart beats with such joy. Thank you for being you, for loving me, and for making every day an adventure worth living.

Here's to 2026 and all the beautiful moments we'll create together.

Forever yours,
With all my love ❤️`
  },
  {
    id: 2,
    title: "Why I Love You",
    date: "A Timeless Love",
    content: `My Beloved Israt,

Let me count the ways I love you...

I love the way you smile when you're happy, the way your eyes light up with excitement. I love your kindness, your strength, and your beautiful soul.

I love how you make even ordinary moments feel extraordinary. I love the sound of your laughter, the warmth of your embrace, and the comfort of your presence.

You are my favorite person, my best friend, and my greatest love. Every day with you is a blessing I never take for granted.

Eternally yours,
With endless love ❤️`
  },
  {
    id: 3,
    title: "Our Dreams for 2026",
    date: "A Year of Promise",
    content: `My Sweet Israt,

As we step into this new year together, my heart is full of dreams for us. Dreams of adventures we'll take, memories we'll make, and love that will continue to grow deeper with each passing day.

I dream of lazy Sunday mornings with you, of spontaneous road trips, of quiet evenings filled with conversation and laughter. I dream of supporting each other through challenges and celebrating each victory together.

Whatever 2026 brings, I know that with you by my side, it will be our best year yet.

Dreaming of us,
Forever your love ❤️`
  },
  {
    id: 4,
    title: "A Promise of Forever",
    date: "Written in the Stars",
    content: `My Darling Israt,

In this letter, I make you a promise — a promise that transcends time and space.

I promise to love you on your best days and your worst. I promise to be your partner, your confidant, and your biggest supporter. I promise to grow with you, to learn with you, and to build a beautiful life together.

I promise that no matter what challenges we face, we will face them together. My love for you is not just for now, but forever.

You are my today and all of my tomorrows.

Promised to you,
With all my heart ❤️`
  }
];

const LoveLetters = () => {
  const navigate = useNavigate();
  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);
  const [openedEnvelopes, setOpenedEnvelopes] = useState<Set<number>>(new Set());
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenEnvelope = (letter: LoveLetter) => {
    setIsOpening(true);
    setOpenedEnvelopes(prev => new Set([...prev, letter.id]));
    
    setTimeout(() => {
      setSelectedLetter(letter);
      setIsOpening(false);
    }, 600);
  };

  const handleCloseLetter = () => {
    setSelectedLetter(null);
  };

  const navigateLetter = (direction: "prev" | "next") => {
    if (!selectedLetter) return;
    const currentIndex = loveLetters.findIndex(l => l.id === selectedLetter.id);
    const newIndex = direction === "prev" 
      ? (currentIndex - 1 + loveLetters.length) % loveLetters.length
      : (currentIndex + 1) % loveLetters.length;
    
    const newLetter = loveLetters[newIndex];
    setOpenedEnvelopes(prev => new Set([...prev, newLetter.id]));
    setSelectedLetter(newLetter);
  };

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      <MusicPlayer />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-card/80 backdrop-blur-sm hover:bg-card"
          >
            <Home size={18} />
            <span className="font-elegant">Home</span>
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/gallery")}
            className="flex items-center gap-2 bg-card/80 backdrop-blur-sm hover:bg-card"
          >
            <span className="font-elegant">Gallery</span>
            <ArrowRight size={18} />
          </Button>
        </div>
      </nav>

      <div className="relative z-10 min-h-screen pt-20 pb-8 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-romantic text-5xl md:text-6xl text-primary mb-4 animate-fade-in-up">
            Love Letter Diary
          </h1>
          <p className="font-elegant text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Click on an envelope to reveal my heart's words
          </p>
        </div>

        {/* Envelopes Grid */}
        {!selectedLetter && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
            {loveLetters.map((letter, index) => (
              <div
                key={letter.id}
                onClick={() => handleOpenEnvelope(letter)}
                className={`
                  relative cursor-pointer transform transition-all duration-500 hover:scale-105
                  ${isOpening ? "pointer-events-none" : ""}
                  animate-fade-in-up
                `}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Envelope */}
                <div className="relative bg-card border-2 border-border rounded-lg shadow-xl overflow-hidden group">
                  {/* Envelope Flap */}
                  <div 
                    className={`
                      absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-rose-gold-light to-blush
                      origin-top transition-transform duration-500
                      ${openedEnvelopes.has(letter.id) ? "rotate-x-180" : ""}
                    `}
                    style={{ 
                      clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                      transformStyle: "preserve-3d"
                    }}
                  />
                  
                  {/* Envelope Body */}
                  <div className="pt-24 pb-8 px-6 text-center">
                    <div className="mb-4">
                      {openedEnvelopes.has(letter.id) ? (
                        <MailOpen className="w-12 h-12 mx-auto text-primary" />
                      ) : (
                        <Mail className="w-12 h-12 mx-auto text-primary group-hover:animate-heartbeat" />
                      )}
                    </div>
                    <h3 className="font-romantic text-2xl text-foreground mb-2">{letter.title}</h3>
                    <p className="font-elegant text-muted-foreground">{letter.date}</p>
                  </div>

                  {/* Wax Seal */}
                  <div className="absolute top-16 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-lg">
                    <Heart className="w-6 h-6 text-accent-foreground fill-current" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Open Letter View */}
        {selectedLetter && (
          <div className="max-w-2xl mx-auto animate-fade-in-up">
            {/* Letter Paper */}
            <div className="relative bg-cream border border-border rounded-lg shadow-2xl p-8 md:p-12">
              {/* Paper Texture Lines */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="border-b border-primary/30" 
                    style={{ marginTop: `${(i + 1) * 1.5}rem` }}
                  />
                ))}
              </div>

              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseLetter}
                className="absolute top-4 right-4 rounded-full"
              >
                <Heart className="w-5 h-5 text-primary" />
              </Button>

              {/* Letter Content */}
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h2 className="font-romantic text-4xl text-primary mb-2">{selectedLetter.title}</h2>
                  <p className="font-elegant text-muted-foreground italic">{selectedLetter.date}</p>
                </div>

                <div className="font-serif text-foreground text-lg leading-relaxed whitespace-pre-line">
                  {selectedLetter.content}
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex justify-between mt-8 pt-4 border-t border-border/50">
                <Button
                  variant="ghost"
                  onClick={() => navigateLetter("prev")}
                  className="flex items-center gap-2 text-primary hover:text-accent"
                >
                  <ArrowLeft size={18} />
                  <span className="font-elegant">Previous</span>
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => navigateLetter("next")}
                  className="flex items-center gap-2 text-primary hover:text-accent"
                >
                  <span className="font-elegant">Next</span>
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>

            {/* Back to Envelopes */}
            <div className="text-center mt-8">
              <Button
                variant="outline"
                onClick={handleCloseLetter}
                className="font-elegant bg-card/80 backdrop-blur-sm"
              >
                Back to All Letters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoveLetters;
