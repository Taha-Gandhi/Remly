export type MemoryMood =
  | "happy"
  | "nostalgic"
  | "romantic"
  | "peaceful"
  | "heartbreaking"
  | "funny"
  | "inspirational"
  | "grateful"
  | "excited"
  | "adventurous"
  | "hopeful"
  | "proud";

export type MemoryVisibility = "public" | "friends" | "private";
export type ReactionType = "like" | "love" | "wow" | "cry" | "inspire";

export type LocationSummary = {
  id: string;
  name: string;
  city?: string;
  country?: string;
  latitude: number;
  longitude: number;
  memory_count: number;
  follower_count: number;
};

export type Memory = {
  id: string;
  title: string;
  description?: string;
  mood: MemoryMood;
  tags: string[];
  visibility: MemoryVisibility;
  is_hidden: boolean;
  latitude: number;
  longitude: number;
  created_at: string;
};
