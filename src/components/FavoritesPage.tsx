import { Post } from "../types";
import PostCard from "./PostCard";
import { Heart, Utensils, Award } from "lucide-react";

interface FavoritesPageProps {
  posts: Post[];
  onLikeToggle: (id: string) => void;
  onCookedClick: (id: string) => void;
  onToggleIngredient: (postId: string, ingredientId: string) => void;
  onAddIngredient: (postId: string, name: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onExploreRecipes: () => void;
}

export default function FavoritesPage({
  posts,
  onLikeToggle,
  onCookedClick,
  onToggleIngredient,
  onAddIngredient,
  onAddComment,
  onExploreRecipes,
}: FavoritesPageProps) {
  // Filter for liked posts
  const favoritedPosts = posts.filter((post) => post.liked);

  return (
    <div className="flex flex-col h-full bg-gray-50/50">
      {/* Header title block */}
      <div className="bg-white px-4 py-3.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-red-50 rounded-lg text-red-500">
            <Heart className="w-4 h-4 fill-red-500" />
          </div>
          <h2 className="text-base font-extrabold text-gray-900 font-display">
            My Favorites ({favoritedPosts.length})
          </h2>
        </div>
        <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">
          Curated Cookbooks
        </span>
      </div>

      {/* Favorites Stream */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {favoritedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-16 px-6">
            <div className="relative mb-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                <Heart className="w-8 h-8 fill-red-100" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1 rounded-full border border-white">
                <Award className="w-3 h-3" />
              </div>
            </div>
            
            <h3 className="text-sm font-bold text-gray-900 font-display">
              No Favorites Yet!
            </h3>
            <p className="text-xs text-gray-400 mt-1.5 max-w-xs leading-normal">
              Any recipe post you tap the heart (❤️) on will be instantly saved here so you can access its checklist later.
            </p>

            <button
              id="favorites-explore-btn"
              onClick={onExploreRecipes}
              className="mt-6 bg-[#ff6321] hover:bg-[#e55319] active:scale-95 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-[#ff6321]/20 transition-all font-display uppercase tracking-wider"
            >
              Explore Delicious Recipes
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 pb-12">
            {favoritedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLikeToggle={onLikeToggle}
                onCookedClick={onCookedClick}
                onToggleIngredient={onToggleIngredient}
                onAddIngredient={onAddIngredient}
                onAddComment={onAddComment}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
