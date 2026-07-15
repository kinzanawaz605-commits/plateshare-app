import { useState } from "react";
import { Chef, Post } from "../types";
import { ChefHat, Settings, Grid, Heart, BookOpen, Edit2, Check, Award } from "lucide-react";

interface ProfilePageProps {
  chef: Chef;
  posts: Post[];
  onSelectPost: (postId: string) => void;
  onUpdateBio: (newBio: string) => void;
}

export default function ProfilePage({
  chef,
  posts,
  onSelectPost,
  onUpdateBio,
}: ProfilePageProps) {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioInput, setBioInput] = useState(chef.bio || "");
  const [profileTab, setProfileTab] = useState<"creations" | "cooked">("creations");

  const handleSaveBio = () => {
    onUpdateBio(bioInput);
    setIsEditingBio(false);
  };

  // Filter posts made by the user
  const userCreations = posts.filter((post) => post.isUserCreated);

  // Filter posts that the user has marked as "Cooked It!"
  const userCooked = posts.filter((post) => post.cookedCount > 0 && !post.isUserCreated);

  // Total cooked accomplishments count
  const myCreatedCookedCount = userCreations.reduce((sum, post) => sum + post.cookedCount, 0);
  const displaysCookedCount = chef.totalCookedCount + myCreatedCookedCount;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* 1. Header Profile Box */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        
        {/* Avatar, Username and Action row */}
        <div className="flex items-center justify-between">
          {/* Circular chef avatar */}
          <div className="relative">
            <div className="p-1 bg-gradient-to-tr from-[#ff6321] to-[#ff9e6e] rounded-full">
              <img
                src={chef.avatar}
                alt={chef.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#ff6321] text-white p-1 rounded-full border border-white shadow-sm">
              <Award className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Quick stats box */}
          <div className="flex-1 flex justify-around ml-4">
            <div className="text-center">
              <span className="block text-sm font-black text-gray-800 font-mono">
                {userCreations.length}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">Shared</span>
            </div>
            
            <div className="text-center">
              <span className="block text-sm font-black text-gray-800 font-mono">
                {chef.followersCount}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">Cooks</span>
            </div>

            <div className="text-center">
              <span className="block text-sm font-black text-gray-800 font-mono">
                {displaysCookedCount}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">Cooked It</span>
            </div>
          </div>
        </div>

        {/* Username Name */}
        <div className="mt-2.5">
          <div className="flex items-center space-x-1.5">
            <h3 className="font-display font-extrabold text-base text-gray-900 leading-tight">
              {chef.name}
            </h3>
            <span className="text-xs text-[#ff6321] font-mono">
              @{chef.username}
            </span>
          </div>
          
          {/* Interactive Bio Description */}
          <div className="mt-1.5 bg-gray-50 rounded-xl p-2.5 border border-gray-100/60">
            {isEditingBio ? (
              <div className="space-y-1.5">
                <textarea
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  className="w-full bg-white border border-gray-200 text-xs p-2 rounded-lg focus:outline-none focus:border-[#ff6321] text-gray-800"
                  rows={2}
                  maxLength={150}
                  placeholder="Tell your kitchen secrets..."
                />
                <div className="flex justify-end space-x-1.5">
                  <button
                    onClick={() => setIsEditingBio(false)}
                    className="text-[10px] font-bold text-gray-400 px-2 py-1 rounded hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveBio}
                    className="bg-[#ff6321] text-white text-[10px] font-bold px-2.5 py-1 rounded flex items-center space-x-1 hover:bg-[#e55319]"
                  >
                    <Check className="w-3 h-3" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start group">
                <p className="text-xs text-gray-600 leading-relaxed italic pr-4">
                  {chef.bio || "No biography added yet. Click edit to write one!"}
                </p>
                <button
                  onClick={() => setIsEditingBio(true)}
                  className="text-gray-400 hover:text-[#ff6321] p-1 rounded-md transition-colors"
                  title="Edit bio"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Grid Tab Selector */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setProfileTab("creations")}
          className={`flex-1 py-3 text-xs font-bold font-display flex items-center justify-center space-x-2 border-b-2 focus:outline-none transition-all ${
            profileTab === "creations"
              ? "border-[#ff6321] text-[#ff6321] bg-[#fff1eb]/20"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>My Shared Recipes ({userCreations.length})</span>
        </button>

        <button
          onClick={() => setProfileTab("cooked")}
          className={`flex-1 py-3 text-xs font-bold font-display flex items-center justify-center space-x-2 border-b-2 focus:outline-none transition-all ${
            profileTab === "cooked"
              ? "border-[#ff6321] text-[#ff6321] bg-[#fff1eb]/20"
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Cooked Book ({userCooked.length})</span>
        </button>
      </div>

      {/* 3. Responsive Photo Grid */}
      <div className="flex-1 overflow-y-auto p-3 no-scrollbar">
        {profileTab === "creations" ? (
          userCreations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <ChefHat className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-400 font-mono">
                No custom recipes posted yet.
              </p>
              <p className="text-[11px] text-gray-400 max-w-xs mx-auto mt-1 leading-normal">
                Click the "+" icon on the bottom navigation bar to share your first plate!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 pb-12">
              {userCreations.map((post) => (
                <div
                  key={post.id}
                  id={`profile-grid-${post.id}`}
                  onClick={() => onSelectPost(post.id)}
                  className="aspect-square bg-gray-50 relative rounded-lg overflow-hidden cursor-pointer group"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover stats overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center space-x-3 text-white transition-all text-xs font-mono font-bold">
                    <span className="flex items-center space-x-0.5">
                      <span>🍳</span>
                      <span>{post.cookedCount}</span>
                    </span>
                    <span className="flex items-center space-x-0.5">
                      <span>❤️</span>
                      <span>{post.likesCount}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          userCooked.length === 0 ? (
            <div className="text-center py-12 px-4">
              <BookOpen className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-400 font-mono">
                Your cooked book is empty.
              </p>
              <p className="text-[11px] text-gray-400 max-w-xs mx-auto mt-1 leading-normal">
                Explore recipes in your feed, buy ingredients, and click "Cooked It! 🍳" to save them here!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 pb-12">
              {userCooked.map((post) => (
                <div
                  key={post.id}
                  id={`profile-grid-${post.id}`}
                  onClick={() => onSelectPost(post.id)}
                  className="aspect-square bg-gray-50 relative rounded-lg overflow-hidden cursor-pointer group"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badge */}
                  <div className="absolute top-1 left-1 bg-amber-500/95 text-white text-[8px] font-bold px-1 rounded shadow">
                    Cooked It
                  </div>

                  {/* Hover stats overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center space-x-3 text-white transition-all text-xs font-mono font-bold">
                    <span className="flex items-center space-x-0.5">
                      <span>🍳</span>
                      <span>{post.cookedCount}</span>
                    </span>
                    <span className="flex items-center space-x-0.5">
                      <span>❤️</span>
                      <span>{post.likesCount}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
