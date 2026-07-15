import { useState, useMemo } from "react";
import { 
  Home, 
  Search, 
  Plus, 
  Heart, 
  User, 
  Camera, 
  MessageSquare, 
  Send, 
  X, 
  ChevronLeft,
  ChefHat,
  Bell,
  Sparkles,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { Post, Story, Chef, TabType } from "./types";
import { initialPosts, initialStories, currentUser } from "./data";

import StoriesSection from "./components/StoriesSection";
import PostCard from "./components/PostCard";
import SearchPage from "./components/SearchPage";
import ProfilePage from "./components/ProfilePage";
import FavoritesPage from "./components/FavoritesPage";
import CreateUploadModal from "./components/CreateUploadModal";

export default function App() {
  // Global State
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [userProfile, setUserProfile] = useState<Chef>(currentUser);
  const [activeTab, setActiveTab] = useState<TabType>("home");

  // Interaction Overlays
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [activeChatThread, setActiveChatThread] = useState<string | null>(null);
  const [chatReplyText, setChatReplyText] = useState("");
  
  // Focused Post View (for Grid detail clicks)
  const [focusedPostId, setFocusedPostId] = useState<string | null>(null);

  // Quick notification banner state
  const [notification, setNotification] = useState<string | null>(null);

  // Direct Message Inbox Data
  const [chatThreads, setChatThreads] = useState([
    {
      id: "maria",
      name: "Chef_Maria",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      category: "Pasta & Italian",
      lastMsg: "Hi! Did you try adding lemon to the butter shrimp?",
      unread: true,
      messages: [
        { sender: "them", text: "Hey there! Thanks for cooking my shrimp recipe! 🍤", time: "10:15 AM" },
        { sender: "them", text: "Did you end up adding lemon? It really cuts through the rich butter and adds brightness!", time: "10:16 AM" }
      ]
    },
    {
      id: "sam",
      name: "Baker_Sam",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      category: "Sweet Desserts",
      lastMsg: "Looks delicious! 🎂 Keep baking!",
      unread: false,
      messages: [
        { sender: "them", text: "Wow, your recipe recreation of my Chocolate Lava Cake looks awesome!", time: "Yesterday" },
        { sender: "them", text: "Looks delicious! 🎂 Keep baking!", time: "Yesterday" }
      ]
    }
  ]);

  // Trigger temporary notification toast
  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // State Updates Handlers passed to children
  const handleLikeToggle = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newLiked = !post.liked;
          const delta = newLiked ? 1 : -1;
          if (newLiked) {
            showToast(`Added "${post.title}" to your favorites! ❤️`);
          }
          return {
            ...post,
            liked: newLiked,
            likesCount: post.likesCount + delta,
          };
        }
        return post;
      })
    );
  };

  const handleCookedClick = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          showToast(`Marked "${post.title}" as cooked! 🍳`);
          return {
            ...post,
            cookedCount: post.cookedCount + 1,
          };
        }
        return post;
      })
    );
  };

  const handleToggleIngredient = (postId: string, ingredientId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            ingredients: post.ingredients.map((ing) =>
              ing.id === ingredientId ? { ...ing, checked: !ing.checked } : ing
            ),
          };
        }
        return post;
      })
    );
  };

  const handleAddIngredient = (postId: string, name: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          showToast(`Added custom ingredient to "${post.title}" checklist! 📝`);
          return {
            ...post,
            ingredients: [
              ...post.ingredients,
              {
                id: `ing_user_${Date.now()}`,
                name,
                checked: false,
              },
            ],
          };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId: string, text: string) => {
    const newCommentObj = {
      id: `comm_${Date.now()}`,
      username: userProfile.username,
      avatar: userProfile.avatar,
      text,
      timestamp: "Just now",
    };
    
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newCommentObj],
          };
        }
        return post;
      })
    );
    showToast("Comment posted successfully! 💬");
  };

  const handleViewStory = (storyId: string) => {
    setStories((prevStories) =>
      prevStories.map((s) => (s.id === storyId ? { ...s, viewed: true } : s))
    );
  };

  const handlePostCreated = (newPost: Post) => {
    setPosts([newPost, ...posts]);
    showToast("Your plate has been shared on the feed! 🚀");
    setActiveTab("home");
  };

  const handleUpdateBio = (newBio: string) => {
    setUserProfile((prev) => ({
      ...prev,
      bio: newBio,
    }));
    showToast("Profile bio updated! ✨");
  };

  // Chat message sending logic
  const handleSendChatMessage = (threadId: string) => {
    if (!chatReplyText.trim()) return;
    
    setChatThreads((prev) =>
      prev.map((thread) => {
        if (thread.id === threadId) {
          return {
            ...thread,
            lastMsg: chatReplyText,
            messages: [
              ...thread.messages,
              { sender: "me", text: chatReplyText, time: "Just now" }
            ]
          };
        }
        return thread;
      })
    );
    setChatReplyText("");

    // Simulate chef quick reply after 2 seconds
    setTimeout(() => {
      setChatThreads((prev) =>
        prev.map((thread) => {
          if (thread.id === threadId) {
            let replies = [
              "That sounds amazing! Let me know if you run into any trouble cooking it.",
              "Wonderful choice! Tag me when you post your plate so I can cheer you on!",
              "Nice kitchen setups! Keep sharing those recipe accomplishments!",
            ];
            let randomReply = replies[Math.floor(Math.random() * replies.length)];
            return {
              ...thread,
              lastMsg: randomReply,
              messages: [
                ...thread.messages,
                { sender: "them", text: randomReply, time: "Just now" }
              ]
            };
          }
          return thread;
        })
      );
    }, 1500);
  };

  const unreadCount = chatThreads.filter(t => t.unread).length;

  const focusedPost = useMemo(() => {
    return posts.find((p) => p.id === focusedPostId) || null;
  }, [posts, focusedPostId]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4" style={{ background: "radial-gradient(circle at center, #1e1e1e 0%, #0a0a0a 100%)" }}>
      {/* 1. Brand Heading for Desktop Background */}
      <div className="hidden lg:flex flex-col items-center mb-5 text-center">
        <div className="flex items-center space-x-2.5 bg-[#fff1eb] border border-[#ff6321]/20 px-4 py-1.5 rounded-full text-[#ff6321]">
          <ChefHat className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-black tracking-widest font-sans uppercase">
            Mobile App Simulator
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mt-2 font-display tracking-tight">
          Welcome to <span className="text-[#ff6321]">PlateShare</span>
        </h1>
        <p className="text-xs text-gray-400 max-w-sm mt-1 leading-normal">
          Test interactive checklists, view chef stories, toggle "Cooked It!" actions, snap simulated photos, and send direct messages.
        </p>
      </div>

      {/* 2. iPhone Mock-up Wrapper */}
      <div className="relative w-full max-w-[360px] h-[720px] bg-black rounded-[48px] p-[10px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7),0_30px_60px_-30px_rgba(0,0,0,0.8)] border-[10px] border-[#1f1f1f] flex flex-col overflow-hidden">
        
        {/* Notch / Dynamic Island */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140px] h-[25px] bg-[#1f1f1f] rounded-b-[18px] z-50 flex items-center justify-center pointer-events-none" />

        {/* Content Box inside Mobile */}
        <div className="w-full h-full bg-[#fcfcfc] rounded-[38px] overflow-hidden flex flex-col relative border border-slate-200">
          
          {/* Top Bar Navigation */}
          <header className="bg-white border-b border-gray-100 px-4 pt-6 pb-2.5 flex items-center justify-between shrink-0">
            {/* Top Bar Left: Camera */}
            <button
              id="top-bar-camera-btn"
              onClick={() => setIsCreateOpen(true)}
              className="p-1.5 text-gray-700 hover:text-[#ff6321] hover:bg-[#fff1eb]/40 rounded-full transition-all focus:outline-none"
              title="Post plate"
            >
              <Camera className="w-5.5 h-5.5" />
            </button>

            {/* Top Bar Center: Logo */}
            <button 
              onClick={() => {
                setActiveTab("home");
                setFocusedPostId(null);
              }}
              className="font-logo italic font-bold text-[20px] text-[#ff6321] tracking-tight focus:outline-none"
            >
              PlateShare
            </button>

            {/* Top Bar Right: Direct Messages */}
            <button
              id="top-bar-inbox-btn"
              onClick={() => {
                setIsInboxOpen(true);
                // Mark threads read on open
                setChatThreads(chatThreads.map(t => ({ ...t, unread: false })));
              }}
              className="p-1.5 text-gray-700 hover:text-[#ff6321] hover:bg-[#fff1eb]/40 rounded-full transition-all focus:outline-none relative"
              title="Direct messages"
            >
              <MessageSquare className="w-5.5 h-5.5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
              )}
            </button>
          </header>

          {/* MAIN APP ROUTER PORTPORTAL */}
          <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
            
            {/* Tab: Home (Feed) */}
            {activeTab === "home" && (
              <div className="flex-1 flex flex-col">
                {/* Horizontal Stories bar */}
                <StoriesSection 
                  stories={stories} 
                  onViewStory={handleViewStory} 
                />

                {/* Vertical Recipe Feed */}
                <div className="divide-y divide-gray-100 flex-1 pb-16">
                  {posts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onLikeToggle={handleLikeToggle}
                      onCookedClick={handleCookedClick}
                      onToggleIngredient={handleToggleIngredient}
                      onAddIngredient={handleAddIngredient}
                      onAddComment={handleAddComment}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Search */}
            {activeTab === "search" && (
              <SearchPage 
                posts={posts} 
                onSelectPost={(id) => setFocusedPostId(id)} 
              />
            )}

            {/* Tab: Favorites */}
            {activeTab === "favorites" && (
              <FavoritesPage
                posts={posts}
                onLikeToggle={handleLikeToggle}
                onCookedClick={handleCookedClick}
                onToggleIngredient={handleToggleIngredient}
                onAddIngredient={handleAddIngredient}
                onAddComment={handleAddComment}
                onExploreRecipes={() => setActiveTab("home")}
              />
            )}

            {/* Tab: Profile */}
            {activeTab === "profile" && (
              <ProfilePage
                chef={userProfile}
                posts={posts}
                onSelectPost={(id) => setFocusedPostId(id)}
                onUpdateBio={handleUpdateBio}
              />
            )}

            {/* DETAILED POST OVERLAY PREVIEW (FOCUSED POPUP DETAIL) */}
            <AnimatePresence>
              {focusedPostId && focusedPost && (
                <motion.div
                  id="focused-post-overlay"
                  initial={{ opacity: 0, x: "100%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "100%" }}
                  transition={{ type: "tween", duration: 0.25 }}
                  className="absolute inset-0 bg-white z-30 flex flex-col h-full"
                >
                  {/* Focus Header */}
                  <div className="px-3.5 py-3 border-b border-gray-100 bg-white flex items-center space-x-2 shrink-0">
                    <button
                      id="close-focused-post"
                      onClick={() => setFocusedPostId(null)}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-500 focus:outline-none"
                    >
                      <ArrowLeft className="w-5.5 h-5.5" />
                    </button>
                    <span className="text-sm font-bold text-gray-800 font-display">
                      Back to Gallery
                    </span>
                  </div>

                  {/* Scrollable PostCard */}
                  <div className="flex-1 overflow-y-auto no-scrollbar pb-12">
                    <PostCard
                      post={focusedPost}
                      onLikeToggle={handleLikeToggle}
                      onCookedClick={handleCookedClick}
                      onToggleIngredient={handleToggleIngredient}
                      onAddIngredient={handleAddIngredient}
                      onAddComment={handleAddComment}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* BOTTOM NAVIGATION BAR */}
          <nav className="bg-white border-t border-gray-100 px-4 py-2 flex items-center justify-between shrink-0 z-20 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
            {/* Tab Home */}
            <button
              id="bottom-nav-home"
              onClick={() => {
                setActiveTab("home");
                setFocusedPostId(null);
              }}
              className={`flex flex-col items-center space-y-0.5 py-1 px-2.5 focus:outline-none transition-all ${
                activeTab === "home" ? "text-[#ff6321] scale-105" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Home className="w-5.5 h-5.5 stroke-[2.2]" />
              <span className="text-[9px] font-bold font-display tracking-wider">Home</span>
            </button>

            {/* Tab Search */}
            <button
              id="bottom-nav-search"
              onClick={() => {
                setActiveTab("search");
                setFocusedPostId(null);
              }}
              className={`flex flex-col items-center space-y-0.5 py-1 px-2.5 focus:outline-none transition-all ${
                activeTab === "search" ? "text-[#ff6321] scale-105" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Search className="w-5.5 h-5.5 stroke-[2.2]" />
              <span className="text-[9px] font-bold font-display tracking-wider">Search</span>
            </button>

            {/* Tab Create overlay */}
            <button
              id="bottom-nav-create"
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center justify-center w-11 h-11 bg-[#ff6321] hover:bg-[#e55319] active:scale-95 text-white rounded-full focus:outline-none shadow-md shadow-[#ff6321]/30 transition-all -translate-y-2 border-4 border-white"
              title="Post plate"
            >
              <Plus className="w-6.5 h-6.5 stroke-[3]" />
            </button>

            {/* Tab Favorites */}
            <button
              id="bottom-nav-favorites"
              onClick={() => {
                setActiveTab("favorites");
                setFocusedPostId(null);
              }}
              className={`flex flex-col items-center space-y-0.5 py-1 px-2.5 focus:outline-none transition-all ${
                activeTab === "favorites" ? "text-[#ff6321] scale-105" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Heart className={`w-5.5 h-5.5 stroke-[2.2] ${activeTab === "favorites" ? "fill-[#ff6321]" : ""}`} />
              <span className="text-[9px] font-bold font-display tracking-wider">Saved</span>
            </button>

            {/* Tab Profile */}
            <button
              id="bottom-nav-profile"
              onClick={() => {
                setActiveTab("profile");
                setFocusedPostId(null);
              }}
              className={`flex flex-col items-center space-y-0.5 py-1 px-2.5 focus:outline-none transition-all ${
                activeTab === "profile" ? "text-[#ff6321] scale-105" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <User className="w-5.5 h-5.5 stroke-[2.2]" />
              <span className="text-[9px] font-bold font-display tracking-wider">Profile</span>
            </button>
          </nav>

          {/* 3. TOAST NOTIFICATION TOAST POPUP */}
          <AnimatePresence>
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: -50, scale: 0.9 }}
                animate={{ opacity: 1, y: 16, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="absolute top-12 left-4 right-4 z-50 bg-zinc-900/95 backdrop-blur-md text-white py-2.5 px-3.5 rounded-xl flex items-center space-x-2.5 shadow-xl border border-zinc-800"
              >
                <div className="bg-[#ff6321] text-white p-1 rounded-md">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <p className="text-[11px] font-semibold text-gray-100 flex-1 leading-snug">
                  {notification}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 4. DM INBOX SLIDE-DOWN DRAWER */}
          <AnimatePresence>
            {isInboxOpen && (
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="absolute inset-0 bg-white z-40 flex flex-col h-full rounded-t-[42px]"
              >
                {/* Inbox Header */}
                <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-2">
                    {activeChatThread ? (
                      <button
                        onClick={() => setActiveChatThread(null)}
                        className="p-1 hover:bg-gray-100 rounded-lg text-gray-500 focus:outline-none"
                      >
                        <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                      </button>
                    ) : null}
                    <h3 className="text-base font-extrabold text-gray-900 font-display">
                      {activeChatThread 
                        ? `@${chatThreads.find(t => t.id === activeChatThread)?.name}`
                        : "Direct Messages"
                      }
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setIsInboxOpen(false);
                      setActiveChatThread(null);
                    }}
                    className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-600 rounded-full transition-colors focus:outline-none"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Inbox Threads or Active Thread */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-4">
                  {!activeChatThread ? (
                    /* Thread list view */
                    <div className="space-y-3">
                      {chatThreads.map((thread) => (
                        <div
                          key={thread.id}
                          id={`inbox-thread-${thread.id}`}
                          onClick={() => setActiveChatThread(thread.id)}
                          className="flex items-center space-x-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer hover:bg-gray-100/50 transition-all"
                        >
                          <img
                            src={thread.avatar}
                            alt={thread.name}
                            className="w-11 h-11 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline">
                              <h4 className="text-xs font-bold text-gray-900 font-display">
                                {thread.name}
                              </h4>
                              <span className="text-[9px] font-mono text-gray-400 uppercase">
                                {thread.category}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500 truncate mt-0.5">
                              {thread.lastMsg}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Expanded thread convo chat bubble stream */
                    <div className="flex flex-col h-full justify-between">
                      <div className="space-y-3 overflow-y-auto pr-1 no-scrollbar flex-1 pb-4">
                        {chatThreads
                          .find((t) => t.id === activeChatThread)
                          ?.messages.map((msg, index) => (
                            <div
                              key={index}
                              className={`flex ${
                                msg.sender === "me" ? "justify-end" : "justify-start"
                              }`}
                            >
                              <div
                                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs ${
                                  msg.sender === "me"
                                    ? "bg-[#ff6321] text-white rounded-tr-none"
                                    : "bg-gray-100 text-gray-800 rounded-tl-none border border-gray-100"
                                }`}
                              >
                                <p className="leading-relaxed">{msg.text}</p>
                                <span className={`block text-[9px] mt-1 text-right font-mono ${
                                  msg.sender === "me" ? "text-orange-100" : "text-gray-400"
                                }`}>
                                  {msg.time}
                                </span>
                              </div>
                            </div>
                          ))}
                      </div>

                      {/* Message Input Drawer footer */}
                      <div className="flex items-center space-x-2 pt-2 border-t border-gray-100 mt-2">
                        <input
                          type="text"
                          placeholder="Type reply..."
                          value={chatReplyText}
                          onChange={(e) => setChatReplyText(e.target.value)}
                          className="flex-1 bg-gray-50 border border-gray-200 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleSendChatMessage(activeChatThread);
                            }
                          }}
                        />
                        <button
                          id="send-dm-message"
                          onClick={() => handleSendChatMessage(activeChatThread)}
                          className="bg-[#ff6321] hover:bg-[#e55319] text-white p-2.5 rounded-xl flex items-center justify-center focus:outline-none transition-colors"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 5. CREATE RECIPE MODAL DRAWER */}
          <AnimatePresence>
            {isCreateOpen && (
              <CreateUploadModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                currentUser={userProfile}
                onPostCreated={handlePostCreated}
              />
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* 3. Small Simulator Instruction note on bottom */}
      <span className="mt-4 text-[11px] text-gray-500 font-mono text-center max-w-xs leading-normal">
        PlateShare Mobile app running inside full-stack virtual container sandboxed on port 3000.
      </span>
    </div>
  );
}
