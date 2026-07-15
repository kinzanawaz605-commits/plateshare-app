import { useState, useEffect } from "react";
import { Story } from "../types";
import { X, ChefHat, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StoriesSectionProps {
  stories: Story[];
  onViewStory?: (id: string) => void;
}

export default function StoriesSection({ stories, onViewStory }: StoriesSectionProps) {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [progress, setProgress] = useState(0);

  // Auto advance/close story preview after 4 seconds
  useEffect(() => {
    if (!activeStory) return;
    
    setProgress(0);
    const intervalTime = 40; // 40ms * 100 steps = 4000ms (4s)
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setActiveStory(null);
          return 100;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [activeStory]);

  const handleStoryClick = (story: Story) => {
    setActiveStory(story);
    if (onViewStory) {
      onViewStory(story.id);
    }
  };

  return (
    <div className="py-3 px-4 bg-white border-b border-gray-100">
      {/* Stories list */}
      <div className="flex space-x-4 overflow-x-auto no-scrollbar py-1">
        {stories.map((story) => (
          <button
            key={story.id}
            id={`story-btn-${story.id}`}
            onClick={() => handleStoryClick(story)}
            className="flex flex-col items-center flex-shrink-0 focus:outline-none group relative"
          >
            {/* Animated Ring Wrapper */}
            <div 
              className={`p-[2px] rounded-full transition-transform duration-200 group-hover:scale-105 ${
                story.viewed 
                  ? "bg-gray-200" 
                  : "bg-gradient-to-tr from-[#ff6321] to-[#ff9e6e]"
              }`}
            >
              <div className="bg-white p-[2px] rounded-full">
                <img
                  src={story.avatar}
                  alt={story.chefName}
                  className="w-14 h-14 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Category badge */}
            <span className="mt-1 text-[10px] text-[#666] font-sans font-semibold tracking-wide max-w-[70px] truncate text-center">
              {story.chefName}
            </span>
            
            {/* Small Sparkle for unviewed */}
            {!story.viewed && (
              <span className="absolute top-0 right-0 bg-orange-500 text-white rounded-full p-[2px] shadow-sm animate-pulse">
                <Sparkles className="w-2.5 h-2.5" />
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Story Overlay Viewer */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            id="story-viewer-overlay"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-50 bg-black flex flex-col justify-between overflow-hidden rounded-3xl"
          >
            {/* Progress Bars */}
            <div className="absolute top-3 left-0 right-0 px-3 z-20 flex space-x-1">
              <div className="h-1 flex-1 bg-gray-600/60 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-orange-500 transition-all duration-300 ease-out" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Header */}
            <div className="absolute top-6 left-0 right-0 px-4 z-20 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent pt-3 pb-8">
              <div className="flex items-center space-x-3">
                <div className="p-[1.5px] bg-orange-500 rounded-full">
                  <img
                    src={activeStory.avatar}
                    alt={activeStory.chefName}
                    className="w-9 h-9 rounded-full object-cover border-2 border-black"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-white text-sm font-semibold tracking-wide drop-shadow-md">
                    {activeStory.chefName}
                  </h4>
                  <div className="flex items-center space-x-1 text-orange-400 text-[10px] font-mono">
                    <ChefHat className="w-3 h-3" />
                    <span>{activeStory.category}</span>
                  </div>
                </div>
              </div>
              <button
                id="close-story-viewer"
                onClick={() => setActiveStory(null)}
                className="p-2 text-white/90 hover:text-white bg-black/30 backdrop-blur-md rounded-full transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Immersive Recipe Image */}
            <div className="relative flex-1 w-full h-full flex items-center justify-center bg-zinc-950">
              <img
                src={activeStory.storyImage}
                alt={activeStory.category}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Tap indicators for instructions */}
              <div 
                className="absolute inset-y-0 left-0 w-1/3 cursor-pointer" 
                onClick={() => setProgress(Math.max(0, progress - 25))}
              />
              <div 
                className="absolute inset-y-0 right-0 w-1/3 cursor-pointer" 
                onClick={() => setProgress(Math.min(100, progress + 25))}
              />

              {/* Central Swipe-Up visual tag */}
              <div className="absolute bottom-16 left-0 right-0 text-center flex flex-col items-center justify-center text-white bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-12 pb-6 px-4">
                <div className="bg-orange-600/90 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-orange-900/30 animate-bounce">
                  <ChefHat className="w-3.5 h-3.5" />
                  <span>Tap to view recipe post</span>
                </div>
                <p className="mt-3 text-sm font-medium text-amber-200">
                  Featuring: {activeStory.category} Recipes
                </p>
                <p className="text-[11px] text-gray-300 max-w-xs mt-1">
                  Tap sides to rewind / fast forward, or swipe up to cook together!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
