import React, { useState, useRef, useEffect, FormEvent } from "react";
import { Post, Chef, Ingredient } from "../types";
import { X, Camera, Image as ImageIcon, Check, ChefHat, Play, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CreateUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: Chef;
  onPostCreated: (post: Post) => void;
}

// Preset food images the user can quickly pick if they don't want to enter an URL
const PRESET_MOCK_IMAGES = [
  { name: "Crispy Grilled Pizza", url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
  { name: "Berry Pancake Stack", url: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=400&q=80" },
  { name: "Spicy Beef Tacos", url: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=400&q=80" },
  { name: "Creamy Matcha Latte", url: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80" }
];

export default function CreateUploadModal({
  isOpen,
  onClose,
  currentUser,
  onPostCreated,
}: CreateUploadModalProps) {
  // Form fields
  const [title, setTitle] = useState("");
  const [prepTime, setPrepTime] = useState("20 mins");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Easy");
  const [caption, setCaption] = useState("");
  const [tagsInput, setTagsInput] = useState("HomeCooked, Delicious");
  const [ingredientsText, setIngredientsText] = useState("2 cups Flour\n1 tbsp Sugar\n1 tsp Vanilla Extract");
  
  // Image type selection
  const [imageType, setImageType] = useState<"url" | "camera">("url");
  const [imageUrl, setImageUrl] = useState("");
  
  // Camera State
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(-1);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Stop camera stream on unmount or close
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    setCapturedImage(null);
    setCameraActive(true);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err: any) {
      console.error("Camera access error:", err);
      setCameraError(
        "Could not access live camera (iframe or SSL constraint). Displaying beautiful simulated food cam instead!"
      );
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      
      if (context) {
        // Set canvas to video dimension
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 640;
        
        // Draw the current frame
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Get data URL
        const dataUrl = canvas.toDataURL("image/jpeg");
        setCapturedImage(dataUrl);
        setImageUrl(dataUrl);
        stopCamera();
      }
    } else {
      // Simulated Capture Fallback (Randomized Unsplash Food images)
      const mockPhotos = [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=500&q=80"
      ];
      const randomPhoto = mockPhotos[Math.floor(Math.random() * mockPhotos.length)];
      setCapturedImage(randomPhoto);
      setImageUrl(randomPhoto);
      setCameraActive(false);
    }
  };

  const selectPreset = (index: number) => {
    setSelectedPresetIndex(index);
    setImageUrl(PRESET_MOCK_IMAGES[index].url);
    setCapturedImage(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Please enter a recipe title!");
    
    const finalImageUrl = imageUrl.trim() || PRESET_MOCK_IMAGES[0].url;

    // Parse ingredients from list (split by newline)
    const ingredientsArray: Ingredient[] = ingredientsText
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .map((line, idx) => ({
        id: `ing_user_${Date.now()}_${idx}`,
        name: line.trim(),
        checked: false,
      }));

    // Parse tags
    const tagsArray = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newPost: Post = {
      id: `post_user_${Date.now()}`,
      chef: currentUser,
      title: title.trim(),
      imageUrl: finalImageUrl,
      cookedCount: 0,
      liked: false,
      likesCount: 0,
      commentsCount: 0,
      comments: [],
      caption: caption.trim() || "Prepared with love from my home kitchen! 👩‍🍳",
      prepTime: prepTime.trim() || "20 mins",
      difficulty: difficulty,
      ingredients: ingredientsArray.length > 0 ? ingredientsArray : [
        { id: `ing_default_${Date.now()}`, name: "Pinch of seasoning", checked: false }
      ],
      tags: tagsArray.length > 0 ? tagsArray : ["Delicious", "Homemade"],
      isUserCreated: true
    };

    onPostCreated(newPost);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setTitle("");
    setPrepTime("20 mins");
    setDifficulty("Easy");
    setCaption("");
    setTagsInput("HomeCooked, Delicious");
    setIngredientsText("2 cups Flour\n1 tbsp Sugar\n1 tsp Vanilla Extract");
    setImageUrl("");
    setCapturedImage(null);
    setCameraActive(false);
    setSelectedPresetIndex(-1);
    stopCamera();
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-40 bg-black/60 flex items-end justify-center rounded-3xl overflow-hidden">
      <motion.div
        id="create-recipe-modal"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="bg-white w-full max-h-[92%] rounded-t-3xl overflow-y-auto flex flex-col shadow-2xl relative"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3.5 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <div className="p-1 bg-[#fff1eb] rounded-lg text-[#ff6321]">
              <ChefHat className="w-4 h-4" />
            </div>
            <h2 className="text-base font-extrabold text-gray-900 font-display">
              Post Your Plate
            </h2>
          </div>
          <button
            id="close-create-modal"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-600 rounded-full transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 flex-1">
          {/* A. Title Input */}
          <div>
            <label className="block text-xs font-bold text-gray-700 font-display mb-1.5 uppercase tracking-wider">
              Recipe Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Grandma's Secret Berry Pie"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
            />
          </div>

          {/* B. Media selector / Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-700 font-display uppercase tracking-wider">
              Recipe Media Cover *
            </label>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setImageType("url");
                }}
                className={`flex items-center justify-center space-x-2 p-2.5 rounded-xl border text-xs font-semibold font-display transition-all ${
                  imageType === "url"
                    ? "bg-[#ff6321] text-white border-[#ff6321] shadow-md shadow-[#ff6321]/15"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Preset & URL</span>
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setImageType("camera");
                  startCamera();
                }}
                className={`flex items-center justify-center space-x-2 p-2.5 rounded-xl border text-xs font-semibold font-display transition-all ${
                  imageType === "camera"
                    ? "bg-[#ff6321] text-white border-[#ff6321] shadow-md shadow-[#ff6321]/15"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Snap Camera</span>
              </button>
            </div>

            {/* URL/Preset tab content */}
            {imageType === "url" && (
              <div className="space-y-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                {/* presets */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-mono font-semibold uppercase">
                    Quick Food Presets
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {PRESET_MOCK_IMAGES.map((preset, idx) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => selectPreset(idx)}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          selectedPresetIndex === idx ? "border-[#ff6321] scale-95" : "border-transparent opacity-80"
                        }`}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          {selectedPresetIndex === idx && (
                            <div className="bg-[#ff6321] text-white p-0.5 rounded-full">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span>OR PASTE MOCK URL</span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>

                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setSelectedPresetIndex(-1);
                    setCapturedImage(null);
                  }}
                  className="w-full bg-white border border-gray-200 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-[#ff6321] text-gray-800"
                />
              </div>
            )}

            {/* Snap Camera tab content */}
            {imageType === "camera" && (
              <div className="bg-zinc-950 p-3 rounded-xl border border-gray-800 text-white flex flex-col items-center">
                
                {/* Cam screen */}
                <div className="relative w-full aspect-square max-w-[240px] bg-black rounded-lg overflow-hidden border border-gray-800">
                  {cameraActive && !capturedImage && (
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                  )}

                  {capturedImage && (
                    <img
                      src={capturedImage}
                      alt="Captured snap"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {!cameraActive && !capturedImage && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 space-y-1.5">
                      <Camera className="w-8 h-8 text-gray-600 animate-pulse" />
                      <span className="text-[10px] font-mono">Camera is idle</span>
                    </div>
                  )}

                  {/* Canvas hidden drawer */}
                  <canvas ref={canvasRef} className="hidden" />
                </div>

                {/* Cam error or fallback notice */}
                {cameraError && (
                  <div className="mt-2.5 p-2 bg-amber-950/40 border border-amber-900/40 rounded-lg flex items-start space-x-2 text-[10px] text-amber-200 leading-normal">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{cameraError}</span>
                  </div>
                )}

                {/* Cam CTA buttons */}
                <div className="flex space-x-2 mt-3 w-full max-w-[240px]">
                  {cameraActive ? (
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="flex-1 bg-[#ff6321] hover:bg-[#e55319] text-white font-extrabold text-xs py-2 rounded-lg flex items-center justify-center space-x-1"
                    >
                      <span>Take Photo</span>
                      <span className="text-sm">📸</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={startCamera}
                      className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs py-2 rounded-lg flex items-center justify-center space-x-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Retake / Start</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* C. Prep and difficulty side-by-side */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 font-display mb-1 uppercase tracking-wider">
                Prep Time
              </label>
              <input
                type="text"
                placeholder="e.g. 25 mins"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 font-display mb-1 uppercase tracking-wider">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
              >
                <option value="Easy">Easy 🟢</option>
                <option value="Medium">Medium 🟡</option>
                <option value="Hard">Hard 🔴</option>
              </select>
            </div>
          </div>

          {/* D. Ingredients */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-gray-700 font-display uppercase tracking-wider">
                Ingredients (One per line) *
              </label>
              <span className="text-[10px] text-gray-400 font-mono">
                Separate with line breaks
              </span>
            </div>
            <textarea
              required
              rows={3}
              placeholder="1 cup of Milk&#10;2 fresh Bananas&#10;Pinch of salt"
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
            />
          </div>

          {/* E. Caption */}
          <div>
            <label className="block text-xs font-bold text-gray-700 font-display mb-1 uppercase tracking-wider">
              Caption / Bio
            </label>
            <textarea
              rows={2}
              placeholder="Tell other cooks the story behind this delicious creation..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
            />
          </div>

          {/* F. Tags input */}
          <div>
            <label className="block text-xs font-bold text-gray-700 font-display mb-1 uppercase tracking-wider">
              Search Tags (Comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Baking, Chocolate, Quick, SugarFree"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-[#ff6321] text-gray-800"
            />
          </div>

          {/* Submit Action Block */}
          <div className="pt-2">
            <button
              type="submit"
              id="submit-new-recipe"
              className="w-full bg-[#ff6321] hover:bg-[#e55319] text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg shadow-[#ff6321]/20 active:scale-95 transition-all font-display uppercase tracking-wider"
            >
              Post Recipe to Feed 🚀
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
