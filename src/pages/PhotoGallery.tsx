import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, X, ArrowLeft, Home, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingHearts } from "@/components/FloatingHearts";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Sparkles } from "@/components/Sparkles";

interface Photo {
  id: number;
  src: string;
  caption: string;
  date: string;
}

// Placeholder photos - replace with your actual couple photos
const photos: Photo[] = [
  {
    id: 1,
    src: "/images/1.jpg",
    caption: "Our beautiful beginning",
    date: "A moment to remember"
  },
  {
    id: 2,
    src: "/images/2.jpg",
    caption: "Adventures together",
    date: "Every journey is better with you"
  },
  {
    id: 3,
    src: "/images/3.jpg",
    caption: "Love in every glance",
    date: "The way you look at me"
  },
  {
    id: 4,
    src: "/images/4.jpg",
    caption: "Dancing through life",
    date: "Moving to our own rhythm"
  },
  {
    id: 5,
    src: "/images/5.jpg",
    caption: "Sunset dreams",
    date: "Ending each day with love"
  },
  {
    id: 6,
    src: "/images/6.jpg",
    caption: "Together forever",
    date: "Building our future"
  }
];

const PhotoGallery = () => {
  const navigate = useNavigate();
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const openLightbox = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const navigatePhoto = (direction: "prev" | "next") => {
    if (!selectedPhoto) return;
    const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id);
    const newIndex = direction === "prev"
      ? (currentIndex - 1 + photos.length) % photos.length
      : (currentIndex + 1) % photos.length;
    setSelectedPhoto(photos[newIndex]);
  };

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      <MusicPlayer />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/letters")}
            className="flex items-center gap-2 bg-card/80 backdrop-blur-sm hover:bg-card"
          >
            <ArrowLeft size={18} />
            <span className="font-elegant">Letters</span>
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-card/80 backdrop-blur-sm hover:bg-card"
          >
            <Home size={18} />
            <span className="font-elegant">Home</span>
          </Button>
        </div>
      </nav>

      <div className="relative z-10 min-h-screen pt-20 pb-8 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-romantic text-5xl md:text-6xl text-primary mb-4 animate-fade-in-up">
            Our Memories
          </h1>
          <p className="font-elegant text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Moments captured in time, forever in our hearts
          </p>
        </div>

        {/* Photo Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(photo)}
              onMouseEnter={() => setHoveredId(photo.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative cursor-pointer group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Photo Frame */}
              <div className="relative overflow-hidden rounded-lg border-4 border-card shadow-xl bg-card p-2 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                {/* Inner Frame */}
                <div className="relative overflow-hidden rounded">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay on Hover */}
                  <div 
                    className={`
                      absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent
                      flex flex-col justify-end p-4 transition-opacity duration-300
                      ${hoveredId === photo.id ? "opacity-100" : "opacity-0"}
                    `}
                  >
                    <h3 className="font-romantic text-2xl text-card">{photo.caption}</h3>
                    <p className="font-elegant text-card/80">{photo.date}</p>
                  </div>

                  {/* Shimmer Effect */}
                  <div 
                    className={`
                      absolute inset-0 bg-gradient-to-r from-transparent via-card/30 to-transparent
                      animate-shimmer transition-opacity duration-300
                      ${hoveredId === photo.id ? "opacity-100" : "opacity-0"}
                    `}
                    style={{ backgroundSize: "200% 100%" }}
                  />
                </div>

                {/* Heart Corner */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Heart className="w-4 h-4 text-primary-foreground fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div 
            className="relative max-w-4xl w-full animate-fade-in-up"
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-card hover:text-primary rounded-full"
            >
              <X size={24} />
            </Button>

            {/* Photo Container */}
            <div className="bg-card rounded-lg overflow-hidden shadow-2xl">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full max-h-[70vh] object-contain"
              />
              <div className="p-6 text-center">
                <h3 className="font-romantic text-3xl text-primary mb-2">{selectedPhoto.caption}</h3>
                <p className="font-elegant text-muted-foreground">{selectedPhoto.date}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigatePhoto("prev")}
                className="pointer-events-auto w-12 h-12 rounded-full bg-card/80 text-foreground hover:bg-card"
              >
                <ChevronLeft size={24} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigatePhoto("next")}
                className="pointer-events-auto w-12 h-12 rounded-full bg-card/80 text-foreground hover:bg-card"
              >
                <ChevronRight size={24} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
