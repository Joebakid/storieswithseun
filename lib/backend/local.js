// lib/backend/local.js
const KEY = "sws_posts_v2";

function uid() { return Math.random().toString(36).slice(2, 10); }
function now() { return new Date().toISOString(); }
const img = (seed, w=1400, h=900) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

const INITIAL_POSTS = [
  // THE BASICS
  { id: uid(), title: "What should you eat to optimize your sleep?", slug: "optimize-sleep-diet",
    excerpt: "Good sleep is inseparable from good health. Foods and habits that support quality sleep.",
    content: "# Optimize Sleep\n\nNutrition & habits for better sleep…", coverImage: img("sleep-1"),
    category: "THE BASICS", readMinutes: 5, status: "published", author: "Seun", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Hydration myths, explained simply", slug: "hydration-myths",
    excerpt: "8 common hydration myths and what you should really do daily.",
    content: "# Hydration Myths\n\nMyth vs fact…", coverImage: img("hydration-2"),
    category: "THE BASICS", readMinutes: 6, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },

  // CLOSE-UP
  { id: uid(), title: "Aspartame: When lobbying dictates science", slug: "aspartame-investigation",
    excerpt: "We look at the evidence and the industry pressures around artificial sweeteners.",
    content: "# Aspartame & Policy\n\nContext and nuance…", coverImage: img("aspartame-3"),
    category: "CLOSE-UP", readMinutes: 30, status: "published", author: "Editor", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Ultra-processed foods: a practical look", slug: "upf-practical",
    excerpt: "What counts as UPF, why it matters, and easy swaps you can make this week.",
    content: "# UPF Practical Guide\n\nSwaps & frameworks…", coverImage: img("upf-4"),
    category: "CLOSE-UP", readMinutes: 9, status: "published", author: "Editor", createdAt: now(), updatedAt: now() },

  // TOP PRODUCTS
  { id: uid(), title: "Top 10 peanut butters (our 2025 picks)", slug: "top-10-peanut-butters",
    excerpt: "We ranked popular jars for ingredients, sugar, and taste. Here’s who wins.",
    content: "# Peanut Butter Picks\n\nCriteria & rankings…", coverImage: img("pb-5"),
    category: "TOP PRODUCTS", readMinutes: 8, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Best budget blenders under $80", slug: "budget-blenders",
    excerpt: "Smoothies on a budget? These picks punch above their price.",
    content: "# Budget Blenders\n\nModels & pros/cons…", coverImage: img("blenders-6"),
    category: "TOP PRODUCTS", readMinutes: 7, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },

  // RECIPES
  { id: uid(), title: "Margherita pizza, but make it lighter", slug: "lighter-margherita-pizza",
    excerpt: "A simple recipe that trims calories without losing the classic flavor.",
    content: "# Lighter Margherita\n\nThin crust & fresh toppings…", coverImage: img("pizza-7"),
    category: "RECIPES", readMinutes: 6, status: "published", author: "Kitchen", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "High-protein breakfast bowls (3 ways)", slug: "protein-breakfast-bowls",
    excerpt: "Savory, sweet, and grab-and-go bowls to start your day right.",
    content: "# Protein Bowls\n\n3 variations…", coverImage: img("bowls-8"),
    category: "RECIPES", readMinutes: 5, status: "published", author: "Kitchen", createdAt: now(), updatedAt: now() },

  // GUIDES
  { id: uid(), title: "Beginner’s guide to reading nutrition labels", slug: "labels-beginner",
    excerpt: "Cut the noise. The 5 real things to check on any label.",
    content: "# Labels 101\n\nWhat matters most…", coverImage: img("labels-9"),
    category: "GUIDES", readMinutes: 10, status: "published", author: "Seun", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Meal prep for busy weeks", slug: "meal-prep-busy",
    excerpt: "Batch once, relax later. A simple schedule and 6 mix-and-match bases.",
    content: "# Meal Prep\n\nPlan & templates…", coverImage: img("prep-10"),
    category: "GUIDES", readMinutes: 12, status: "published", author: "Seun", createdAt: now(), updatedAt: now() },

  // NEWS
  { id: uid(), title: "New WHO advisory: salt reduction targets", slug: "who-salt-news",
    excerpt: "What the numbers mean for you and easy swaps to hit them.",
    content: "# Salt Targets\n\nPractical takeaways…", coverImage: img("salt-11"),
    category: "NEWS", readMinutes: 4, status: "published", author: "Editor", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Study spotlight: fiber and longevity", slug: "fiber-longevity",
    excerpt: "Another data point linking fiber to better long-term outcomes.",
    content: "# Fiber Study\n\nSummary & caveats…", coverImage: img("fiber-12"),
    category: "NEWS", readMinutes: 4, status: "published", author: "Editor", createdAt: now(), updatedAt: now() },

  // More to fill the grid nicely
  { id: uid(), title: "Coffee timing and cortisol", slug: "coffee-cortisol",
    excerpt: "When to drink coffee for energy without the crash.",
    content: "# Coffee Timing\n\nCircadian basics…", coverImage: img("coffee-13"),
    category: "THE BASICS", readMinutes: 5, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Electrolytes: when you actually need them", slug: "electrolytes-need",
    excerpt: "Spoiler: not every day. Here’s when they help.",
    content: "# Electrolytes\n\nUse cases…", coverImage: img("electrolytes-14"),
    category: "CLOSE-UP", readMinutes: 6, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "Top 7 air fryers (2025)", slug: "air-fryers-2025",
    excerpt: "Crispy results, easy cleanup—our 7 favorites this year.",
    content: "# Air Fryers\n\nCriteria & picks…", coverImage: img("airfryer-15"),
    category: "TOP PRODUCTS", readMinutes: 7, status: "published", author: "Team SWS", createdAt: now(), updatedAt: now() },
  { id: uid(), title: "5-minute chia pudding base", slug: "chia-pudding-5m",
    excerpt: "A base you can dress up 10 different ways.",
    content: "# Chia Base\n\nRatios & toppings…", coverImage: img("chia-16"),
    category: "RECIPES", readMinutes: 3, status: "published", author: "Kitchen", createdAt: now(), updatedAt: now() },
];

function load() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function save(list) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(list));
}

export function ensureSeed() {
  if (typeof window === "undefined") return;
  const current = load();
  if (current.length === 0) save(INITIAL_POSTS);
}

export const localBackend = {
  async listPosts(filters = {}) {
    ensureSeed();
    const items = load().sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
    if (filters.includeDrafts) return items;
    if (filters.status) return items.filter(i => i.status === filters.status);
    return items.filter(i => i.status === "published");
  },
  async getPostBySlug(slug) { ensureSeed(); return load().find(p => p.slug === slug) || null; },
  async getPostById(id) { ensureSeed(); return load().find(p => p.id === id) || null; },
  async createPost(post) {
    ensureSeed();
    const list = load();
    const item = { id: uid(), createdAt: now(), updatedAt: now(), status: "draft", ...post };
    list.push(item); save(list); return item;
  },
  async updatePost(id, updates) {
    ensureSeed();
    const list = load();
    const i = list.findIndex(p => p.id === id);
    if (i === -1) throw new Error("Not found");
    list[i] = { ...list[i], ...updates, updatedAt: now() };
    save(list); return list[i];
  },
  async deletePost(id) { ensureSeed(); const list = load().filter(p => p.id !== id); save(list); },
};

export default localBackend;
