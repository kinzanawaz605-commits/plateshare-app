import React, { useState, FormEvent } from "react";
import { Post } from "../types";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Check, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Flame, 
  ChefHat, 
  Send,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PostCardProps {
  key?: string;
  post: Post;
  onLikeToggle: (id: string) => void;
  onCookedClick: (id: string) => void;
  onToggleIngredient: (postId: string, ingredientId: string) => void;
  onAddIngredient: (postId: string, name: string) => void;
  onAddComment: (postId: string, text: string) => void;
}

export default function PostCard({
  post,
  onLikeToggle,
  onCookedClick,
  onToggleIngredient,
  onAddIngredient,
  onAddComment,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isIngredientsExpanded, setIsIngredientsExpanded] = useState(false);
  const [customIngredient, setCustomIngredient] = useState("");
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [cookedAnimate, setCookedAnimate] = useState(false);

  const handleAddIngredientSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customIngredient.trim()) return;
    onAddIngredient(post.id, customIngredient.trim());
    setCustomIngredient("");
  };

  const handleAddCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(post.id, newComment.trim());
    setNewComment("");
  };

  const handleShareClick = () => {
    // Simulate share link copy
    setCopiedNotification(true);
    setTimeout(() => {
      setCopiedNotification(false);
    }, 2000);
  };

  const handleCookedPress = () => {
    setCookedAnimate(true);
    onCookedClick(post.id);
    setTimeout(() => {
      setCookedAnimate(false);
    }, 600);
  };

  // Calculate completed ingredients percent
  const totalIngredients = post.ingredients.length;
  const completedIngredients = post.ingredients.filter((i) => i.checked).length;
  const progressPercent = totalIngredients > 0 ? Math.round((completedIngredients / totalIngredients) * 100) : 0;

  return (
    <div 
      id={`post-card-${post.id}`}
      className="bg-white border-b border-gray-100 last:border-b-0"
    >
      {/* 1. Header with Chef info */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="p-[1.5px] bg-gradient-to-tr from-[#ff6321] to-[#ff9e6e] rounded-full">
            <img
              src={post.chef.avatar}
              alt={post.chef.username}
              className="w-10 h-10 rounded-full object-cover border border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-sm font-bold text-gray-900 font-display">
                {post.chef.username}
              </span>
              {post.chef.followersCount > 5000 && (
                <span className="bg-orange-100 text-orange-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full font-mono">
                  Pro Chef
                </span>
              )}
            </div>
            <span className="text-[11px] text-gray-400 font-mono">
              {post.chef.name}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-xs font-mono font-medium text-gray-500">
          <Clock className="w-3.5 h-3.5 text-gray-400" />
          <span>{post.prepTime}</span>
        </div>
      </div>

      {/* 2. Beautiful Food Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden group">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Difficulty overlay */}
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full text-white tracking-wider uppercase shadow-md ${
          post.difficulty === "Easy" 
            ? "bg-green-500/90" 
            : post.difficulty === "Medium"
            ? "bg-orange-500/90"
            : "bg-red-500/90"
        }`}>
          {post.difficulty}
        </span>

        {/* Floating confetti when cooked is pressed */}
        <AnimatePresence>
          {cookedAnimate && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.9, 1, 0] }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white pointer-events-none z-10"
            >
              <div className="bg-orange-600 p-4 rounded-full shadow-2xl">
                <span className="text-4xl animate-bounce inline-block">🍳</span>
              </div>
              <p className="mt-3 font-display font-extrabold text-lg text-amber-300 drop-shadow-md">
                Cooked It! +1
              </p>
              <p className="text-xs text-white/95">Added to your cooking accomplishments</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. High Fidelity Action Bar */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Heart Like */}
          <button
            id={`like-btn-${post.id}`}
            onClick={() => onLikeToggle(post.id)}
            className="group flex items-center space-x-1.5 focus:outline-none"
          >
            <div className="relative p-1">
              <Heart
                className={`w-6 h-6 transition-all duration-300 ${
                  post.liked
                    ? "fill-red-500 text-red-500 scale-110"
                    : "text-gray-700 group-hover:text-red-500 group-hover:scale-110"
                }`}
              />
            </div>
            <span className={`text-xs font-mono font-semibold ${post.liked ? "text-red-500" : "text-gray-500"}`}>
              {post.likesCount}
            </span>
          </button>

          {/* Comment Message */}
          <button
            id={`comment-btn-${post.id}`}
            onClick={() => setShowComments(!showComments)}
            className="group flex items-center space-x-1.5 text-gray-700 hover:text-orange-500 transition-colors focus:outline-none"
          >
            <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-xs font-mono font-semibold text-gray-500 group-hover:text-orange-500">
              {post.comments.length}
            </span>
          </button>

          {/* Share */}
          <button
            id={`share-btn-${post.id}`}
            onClick={handleShareClick}
            className="group text-gray-700 hover:text-orange-500 transition-colors focus:outline-none relative"
          >
            <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
            
            {/* Copied alert popover */}
            <AnimatePresence>
              {copiedNotification && (
                <motion.span
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -28, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  className="absolute left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[9px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap z-20"
                >
                  Link Copied! 🔗
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Prominent COOKED IT! Button */}
        <button
          id={`cooked-btn-${post.id}`}
          onClick={handleCookedPress}
          className="flex items-center space-x-1.5 bg-[#fff1eb] text-[#ff6321] border border-[#ff6321] hover:bg-[#ffe3d6] active:scale-95 font-bold text-xs px-3.5 py-1.5 rounded-full transition-all focus:outline-none"
        >
          <span>{post.cookedCount} Cooked It</span>
          <span className="text-sm">🍳</span>
        </button>
      </div>

      {/* 4. Caption and Counters */}
      <div className="px-4 pb-2">
        {/* Cooked Counter */}
        <div className="mb-2 bg-amber-50 border border-amber-100/50 rounded-lg py-1.5 px-3 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-xs text-amber-800 font-semibold">
            <span className="text-sm">🔥</span>
            <span>{post.cookedCount} People Cooked This!</span>
          </div>
          <div className="flex -space-x-1.5">
            <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=50&q=80" referrerPolicy="no-referrer" />
            <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=50&q=80" referrerPolicy="no-referrer" />
            <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=50&q=80" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Post Title */}
        <h3 className="font-display font-extrabold text-base text-gray-900 leading-tight">
          {post.title}
        </h3>

        {/* Caption */}
        <p className="text-gray-600 text-xs mt-1 leading-relaxed">
          <span className="font-bold text-gray-800 mr-1.5">{post.chef.username}</span>
          {post.caption}
        </p>

        {/* Hash tags */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-sans font-semibold text-[#ff6321] bg-[#fff1eb] px-2 py-0.5 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* 5. INTERACTIVE INGREDIENTS CHECKLIST */}
      <div className="px-4 pb-4">
        <div className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/70">
          <button
            id={`toggle-ingredients-${post.id}`}
            onClick={() => setIsIngredientsExpanded(!isIngredientsExpanded)}
            className="w-full flex items-center justify-between p-3 text-left focus:outline-none hover:bg-gray-100/50 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-gray-800 font-display flex items-center space-x-1.5">
                <span>Ingredients Checklist</span>
                <span className="bg-[#fff1eb] text-[#ff6321] text-[10px] font-bold px-2 py-0.5 rounded-full font-sans">
                  {completedIngredients}/{totalIngredients}
                </span>
              </span>
            </div>
            
            <div className="flex items-center space-x-3 text-xs text-gray-400">
              <span className="text-[10px] font-mono font-semibold text-gray-500">
                {progressPercent}% prepped
              </span>
              {isIngredientsExpanded ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </div>
          </button>

          {/* Progress bar */}
          <div className="w-full h-1 bg-gray-200">
            <div 
              className="h-full bg-[#ff6321] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <AnimatePresence>
            {isIngredientsExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-3 pt-2 space-y-2.5 border-t border-gray-100 bg-white">
                  {/* Ingredients Checklist Items */}
                  <div className="space-y-1.5">
                    {post.ingredients.map((ing) => (
                      <div
                        key={ing.id}
                        id={`ing-row-${ing.id}`}
                        onClick={() => onToggleIngredient(post.id, ing.id)}
                        className="flex items-center space-x-2.5 py-1 px-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                            ing.checked
                              ? "bg-[#ff6321] border-[#ff6321] text-white"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {ing.checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span
                          className={`text-xs select-none ${
                            ing.checked ? "text-gray-400 line-through decoration-gray-300" : "text-gray-700"
                          }`}
                        >
                          {ing.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Add Custom Ingredient Form */}
                  <form
                    id={`add-ing-form-${post.id}`}
                    onSubmit={handleAddIngredientSubmit}
                    className="flex items-center mt-3 pt-2.5 border-t border-dashed border-gray-100"
                  >
                    <input
                      type="text"
                      placeholder="Add custom ingredient..."
                      value={customIngredient}
                      onChange={(e) => setCustomIngredient(e.target.value)}
                      className="flex-1 bg-gray-50 border border-gray-200 text-xs px-3 py-1.5 rounded-l-lg focus:outline-none focus:border-orange-300 text-gray-700"
                    />
                    <button
                      type="submit"
                      id={`add-ing-btn-${post.id}`}
                      className="bg-[#ff6321] hover:bg-[#e55319] text-white px-3 py-1.5 rounded-r-lg flex items-center justify-center focus:outline-none transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 6. EXPANDABLE FUNCTIONAL COMMENT SECTION */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gray-50 border-t border-gray-100"
          >
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-gray-800 font-display">
                  COMMENTS ({post.comments.length})
                </h4>
                <button
                  onClick={() => setShowComments(false)}
                  className="text-[10px] text-gray-400 font-mono hover:text-gray-600"
                >
                  Collapse
                </button>
              </div>

              {/* Comment List */}
              <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                {post.comments.length === 0 ? (
                  <p className="text-xs text-gray-400 italic text-center py-2">
                    No comments yet. Be the first to ask a question!
                  </p>
                ) : (
                  post.comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-2.5 items-start">
                      <img
                        src={comment.avatar}
                        alt={comment.username}
                        className="w-7 h-7 rounded-full object-cover mt-0.5"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 bg-white p-2.5 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-bold text-gray-900 font-display">
                            {comment.username}
                          </span>
                          <span className="text-[9px] text-gray-400 font-mono">
                            {comment.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 leading-normal">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Add Comment Input */}
              <form
                id={`add-comment-form-${post.id}`}
                onSubmit={handleAddCommentSubmit}
                className="flex items-center space-x-2 pt-2 border-t border-gray-200"
              >
                <input
                  type="text"
                  placeholder="Ask a question or leave a review..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1 bg-white border border-gray-200 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-orange-400 text-gray-700"
                />
                <button
                  type="submit"
                  id={`submit-comment-btn-${post.id}`}
                  className="bg-[#ff6321] hover:bg-[#e55319] text-white p-2 rounded-xl flex items-center justify-center focus:outline-none transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
