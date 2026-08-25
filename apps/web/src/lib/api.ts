// apps/web/src/lib/api.ts
const API_URL = "http://localhost:3000";

// Gets the saved token from browser storage, so every request can prove who's logged in.
function getToken(): string | null {
  return localStorage.getItem("token");
}

// A small wrapper around fetch that automatically attaches the auth token
// and the base URL, so every other file doesn't repeat this boilerplate.
async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Something went wrong");
  }
  // Handle empty responses (like DELETE calls that return 204 No Content).
  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getAchievements: () => apiFetch("/auth/achievements"),

  getChatHistory: () => apiFetch("/chat/history"),
  sendChatMessage: (message: string) =>
    apiFetch("/chat", { method: "POST", body: JSON.stringify({ message }) }),

  signup: (email: string, password: string, name: string) =>
    apiFetch("/auth/signup", { method: "POST", body: JSON.stringify({ email, password, name }) }),

  login: (email: string, password: string) =>
    apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),

  getMe: () => apiFetch("/auth/me"),

  getHabits: () => apiFetch("/habits"),

  createHabit: (name: string, pillar: string) =>
    apiFetch("/habits", { method: "POST", body: JSON.stringify({ name, pillar }) }),

  createCheckIn: (habitId: string, date: string, completed: boolean) =>
    apiFetch("/checkins", { method: "POST", body: JSON.stringify({ habitId, date, completed }) }),

  getMoods: () => apiFetch("/moods"),

  updateProfile: (avatarUrl?: string, coverUrl?: string) =>
    apiFetch("/auth/me", { method: "PATCH", body: JSON.stringify({ avatarUrl, coverUrl }) }),

  getActivity: () => apiFetch("/auth/activity"),

  createMood: (moodEmoji: string, note: string, images: string[], emotions: string[], tags: string[]) =>
    apiFetch("/moods", { method: "POST", body: JSON.stringify({ moodEmoji, note, images, emotions, tags }) }),

  getWeeklyReport: () => apiFetch("/reports/weekly"),

  getPosts: (page: number = 1) => apiFetch(`/posts?page=${page}`),

  createPost: (content: string, images: string[]) =>
    apiFetch("/posts", { method: "POST", body: JSON.stringify({ content, images }) }),

  updatePost: (id: string, content: string, images: string[]) =>
    apiFetch(`/posts/${id}`, { method: "PUT", body: JSON.stringify({ content, images }) }),

  deletePost: (id: string) => apiFetch(`/posts/${id}`, { method: "DELETE" }),

  likePost: (id: string) => apiFetch(`/posts/${id}/like`, { method: "POST" }),

  unlikePost: (id: string) => apiFetch(`/posts/${id}/like`, { method: "DELETE" }),

  addComment: (postId: string, content: string) =>
    apiFetch(`/posts/${postId}/comments`, { method: "POST", body: JSON.stringify({ content }) }),

  deleteComment: (id: string) => apiFetch(`/posts/comments/${id}`, { method: "DELETE" }),

    getBoards: () => apiFetch("/boards"),

  getBoard: (id: string) => apiFetch(`/boards/${id}`),

  createBoard: (name: string) =>
    apiFetch("/boards", { method: "POST", body: JSON.stringify({ name }) }),

  renameBoard: (id: string, name: string) =>
    apiFetch(`/boards/${id}`, { method: "PUT", body: JSON.stringify({ name }) }),

  deleteBoard: (id: string) => apiFetch(`/boards/${id}`, { method: "DELETE" }),

  addBoardImage: (boardId: string, imageUrl: string) =>
    apiFetch(`/boards/${boardId}/images`, { method: "POST", body: JSON.stringify({ imageUrl }) }),

  deleteBoardImage: (id: string) => apiFetch(`/boards/images/${id}`, { method: "DELETE" }),

  reorderBoardImages: (boardId: string, imageIds: string[]) =>
    apiFetch(`/boards/${boardId}/reorder`, { method: "PUT", body: JSON.stringify({ imageIds }) }),

  getCycleStatus: () => apiFetch("/cycle/status"),

  logPeriod: (periodStartDate: string) =>
    apiFetch("/cycle/log", { method: "POST", body: JSON.stringify({ periodStartDate }) }),

  getCycleHistory: () => apiFetch("/cycle/history"),

  getNearbyPlaces: (lat: number, lng: number, category: string) =>
    apiFetch(`/locations/nearby?lat=${lat}&lng=${lng}&category=${category}`),

  getDailyAdvice: () => apiFetch("/advice/daily"),

  getNotifications: () => apiFetch("/notifications"),

  markNotificationRead: (id: string) =>
    apiFetch(`/notifications/${id}/read`, { method: "PUT" }),
};
