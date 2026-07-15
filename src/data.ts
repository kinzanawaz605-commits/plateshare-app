import { Chef, Post, Story } from "./types";

export const currentUser: Chef = {
  id: "user_me",
  username: "YourKitchen",
  name: "You (Home Chef)",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  bio: "Passionate home cook exploring world flavors 🌶️. Sharing simple, healthy, and delicious home recipes.",
  followersCount: 142,
  followingCount: 98,
  totalCookedCount: 15,
};

export const initialStories: Story[] = [
  {
    id: "story_1",
    chefName: "Chef_Maria",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    category: "Pasta & Italian",
    viewed: false,
    storyImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "story_2",
    chefName: "Baker_Sam",
    avatar: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&q=80",
    category: "Sweet Desserts",
    viewed: false,
    storyImage: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "story_3",
    chefName: "Veggie_Green",
    avatar: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80",
    category: "Healthy Bowls",
    viewed: false,
    storyImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "story_4",
    chefName: "SushiMaster_Ken",
    avatar: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80",
    category: "Sushi & Rolls",
    viewed: false,
    storyImage: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "story_5",
    chefName: "GrillChef_Dan",
    avatar: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80",
    category: "Smoked BBQ",
    viewed: false,
    storyImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80",
  }
];

export const initialPosts: Post[] = [
  {
    id: "post_1",
    chef: {
      id: "chef_maria",
      username: "Chef_Maria",
      name: "Maria Romano",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      followersCount: 12500,
      followingCount: 340,
      totalCookedCount: 1420,
    },
    title: "Sizzling Garlic Butter Shrimp",
    imageUrl: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?auto=format&fit=crop&w=600&q=80",
    cookedCount: 42,
    liked: false,
    likesCount: 184,
    commentsCount: 3,
    comments: [
      {
        id: "c1",
        username: "FoodiePaul",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
        text: "Just cooked this and it was delicious! Simple yet restaurant-worthy 🦐",
        timestamp: "2h ago"
      },
      {
        id: "c2",
        username: "Linda_Cooks",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
        text: "Adding a squeeze of lemon at the end works wonders!",
        timestamp: "1h ago"
      },
      {
        id: "c3",
        username: "NicoEats",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
        text: "Looks absolutely mouthwatering, saving this to my weekend plan!",
        timestamp: "30m ago"
      }
    ],
    caption: "Nothing beats the simple aroma of fresh shrimp tossed in sizzling hot garlic butter and herbs. Serve with warm crusty bread!",
    prepTime: "15 mins",
    difficulty: "Easy",
    ingredients: [
      { id: "ing1_1", name: "400g Fresh Jumbo Shrimp (peeled and deveined)", checked: true },
      { id: "ing1_2", name: "6 cloves Garlic (finely minced)", checked: true },
      { id: "ing1_3", name: "4 tbsp Salted Butter", checked: true },
      { id: "ing1_4", name: "1 tbsp Fresh Lemon Juice", checked: false },
      { id: "ing1_5", name: "Fresh Parsley (chopped)", checked: false },
      { id: "ing1_6", name: "Pinch of Red Chili Flakes", checked: false }
    ],
    tags: ["Seafood", "Quick & Easy", "Dinner"]
  },
  {
    id: "post_2",
    chef: {
      id: "chef_sam",
      username: "Baker_Sam",
      name: "Sam Higgins",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      followersCount: 8400,
      followingCount: 150,
      totalCookedCount: 940,
    },
    title: "Rich Chocolate Lava Cake",
    imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    cookedCount: 79,
    liked: true,
    likesCount: 322,
    commentsCount: 2,
    comments: [
      {
        id: "c4",
        username: "SweetToothSally",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
        text: "That liquid chocolate center is pure magic! Followed your steps and it worked on my first try!",
        timestamp: "4h ago"
      },
      {
        id: "c5",
        username: "GrannyBakes",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80",
        text: "Perfect baking time definition is key here. Well written recipe!",
        timestamp: "3h ago"
      }
    ],
    caption: "The ultimate indulgent dessert. Crisp around the edges with a rich, warm gooey dark chocolate center that flows when cut open.",
    prepTime: "25 mins",
    difficulty: "Medium",
    ingredients: [
      { id: "ing2_1", name: "100g High-quality Dark Chocolate (60%+ cacao)", checked: true },
      { id: "ing2_2", name: "50g Unsalted Butter", checked: true },
      { id: "ing2_3", name: "2 Whole Eggs & 2 Egg Yolks", checked: true },
      { id: "ing2_4", name: "50g Fine Granulated Sugar", checked: true },
      { id: "ing2_5", name: "2 tbsp All-purpose Flour", checked: false },
      { id: "ing2_6", name: "Powdered sugar and fresh berries for garnish", checked: false }
    ],
    tags: ["Dessert", "Chocolate", "Baking"]
  },
  {
    id: "post_3",
    chef: {
      id: "chef_green",
      username: "Veggie_Green",
      name: "Chloe Green",
      avatar: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80",
      followersCount: 6100,
      followingCount: 420,
      totalCookedCount: 450,
    },
    title: "Rainbow Avocado Quinoa Bowl",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    cookedCount: 23,
    liked: false,
    likesCount: 95,
    commentsCount: 1,
    comments: [
      {
        id: "c6",
        username: "FitnessFreak",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80",
        text: "My favorite meal prep of all time! The lemon tahini dressing is amazing.",
        timestamp: "1d ago"
      }
    ],
    caption: "A nutrient-dense superfood power bowl. Fluffy tricolor quinoa topped with ripe avocados, sweet cherry tomatoes, shredded beets, and zesty tahini drizzle.",
    prepTime: "20 mins",
    difficulty: "Easy",
    ingredients: [
      { id: "ing3_1", name: "1 cup Tricolor Quinoa (cooked)", checked: true },
      { id: "ing3_2", name: "1 ripe Avocado (sliced)", checked: true },
      { id: "ing3_3", name: "Handful of Cherry Tomatoes (halved)", checked: true },
      { id: "ing3_4", name: "1/2 cup Shredded Beets & Carrots", checked: false },
      { id: "ing3_5", name: "2 tbsp Creamy Sesame Tahini", checked: false },
      { id: "ing3_6", name: "Fresh squeeze of lemon and sea salt", checked: false }
    ],
    tags: ["Healthy", "Vegetarian", "Gluten-Free"]
  }
];
