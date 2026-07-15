import { useState } from "react";
import { Post } from "../types";
import { Search as SearchIcon, Utensils, Flame, Sparkles, AlertCircle } from "lucide-react";

interface SearchPageProps {
  posts: Post[];
  onSelectPost: (postId: string) => void;
}

const SEARCH_CATEGORIES = [
  "All",
  "Seafood",
  "Dessert",
  "Healthy",
  "Pasta",
  "Baking",
  "Vegetarian"
];

export default function SearchPage({ posts, onSelectPost }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter posts based on search input & category chip
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.chef.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = 
      selectedCategory === "All" ||
      post.tags.some((tag) => tag.toLowerCase() === selectedCategory.toLowerCase()) ||
      post.title.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full bg-gray-50/50">
      {/* Search Header Container */}
      <div className="bg-white px-4 py-3.5 border-b border-gray-100">
        <div className="relative">
          <input
            type="text"
            placeholder="Search recipes, ingredients, or chefs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-[#ff6321] focus:bg-white text-gray-800 transition-all placeholder:text-gray-400"
          />
          <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        {/* Scrollable category tags */}
        <div className="flex space-x-2 overflow-x-auto no-scrollbar mt-3.5 pb-1">
          {SEARCH_CATEGORIES.map((category) => (
            <button
              key={category}
              id={`filter-chip-${category}`}
              onClick={() => setSelectedCategory(category)}
              className={`text-[11px] font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all focus:outline-none font-display ${
                selectedCategory === category
                  ? "bg-[#ff6321] text-white shadow-md shadow-[#ff6321]/15 scale-95"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Results */}
      <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
        {filteredPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12 px-6">
            <div className="p-3 bg-[#fff1eb] rounded-full text-[#ff6321] mb-3 animate-bounce">
              <Utensils className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 font-display">
              No Plates Shared Yet!
            </h3>
            <p className="text-xs text-gray-400 mt-1 max-w-xs leading-normal">
              We couldn't find matches for "{searchQuery || selectedCategory}". Try looking up "shrimp", "lava", or posting your own secret recipe!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                id={`search-item-${post.id}`}
                onClick={() => onSelectPost(post.id)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 cursor-pointer group flex flex-col"
              >
                {/* Photo container */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className={`absolute top-2 right-2 text-[8px] font-bold px-1.5 py-0.5 rounded-full text-white ${
                    post.difficulty === "Easy" 
                      ? "bg-green-500/95" 
                      : post.difficulty === "Medium"
                      ? "bg-[#ff6321]/95"
                      : "bg-red-500/95"
                  }`}>
                    {post.difficulty}
                  </span>
                </div>

                {/* Info Text */}
                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-800 line-clamp-1 font-display leading-snug group-hover:text-[#ff6321] transition-colors">
                      {post.title}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-mono">
                      by @{post.chef.username}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50 text-[9px] text-gray-500 font-mono">
                    <div className="flex items-center space-x-0.5">
                      <Flame className="w-3 h-3 text-[#ff6321]" />
                      <span>{post.cookedCount} cooked</span>
                    </div>
                    <div className="flex items-center space-x-0.5">
                      <span className="text-xs">❤️</span>
                      <span>{post.likesCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
