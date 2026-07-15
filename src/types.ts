export interface Chef {
  id: string;
  username: string;
  name: string;
  avatar: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  totalCookedCount: number;
}

export interface Ingredient {
  id: string;
  name: string;
  checked: boolean;
}

export interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  chef: Chef;
  title: string;
  imageUrl: string;
  cookedCount: number;
  liked: boolean;
  likesCount: number;
  commentsCount: number;
  comments: Comment[];
  caption: string;
  prepTime: string;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: Ingredient[];
  tags: string[];
  isUserCreated?: boolean;
}

export interface Story {
  id: string;
  chefName: string;
  avatar: string;
  category: string;
  viewed: boolean;
  storyImage: string;
}

export type TabType = "home" | "search" | "create" | "favorites" | "profile";
