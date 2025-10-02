const KEY = 'sws_posts_v1';
function uid(){ return Math.random().toString(36).slice(2, 10); }
function now(){ return new Date().toISOString(); }


function load(){
if (typeof window === 'undefined') return [];
try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
function save(list){ if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(list)); }


(function seed(){
if (typeof window === 'undefined') return;
const current = load();
if (current.length === 0) {
const demo = [{
id: uid(),
title: 'Welcome to StoriesWithSeun',
slug: 'welcome-to-storieswithseun',
excerpt: 'A clean frontend you can hand off to any backend.',
content: '# Hello!\n\nThis is **Markdown**. Replace storage later with Supabase.',
coverImage: '',
status: 'published',
author: 'Seun',
createdAt: now(),
updatedAt: now()
}];
save(demo);
}
})();


export const localBackend = {
async listPosts(filters={}){
const items = load().sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt));
if (filters.includeDrafts) return items;
if (filters.status) return items.filter(i=>i.status===filters.status);
return items.filter(i=>i.status==='published');
},
async getPostBySlug(slug){ return load().find(p=>p.slug===slug) || null; },
async getPostById(id){ return load().find(p=>p.id===id) || null; },
async createPost(post){ const list = load(); const item = { id: uid(), createdAt: now(), updatedAt: now(), status:'draft', ...post }; list.push(item); save(list); return item; },
async updatePost(id, updates){ const list = load(); const i = list.findIndex(p=>p.id===id); if (i===-1) throw new Error('Not found'); list[i] = { ...list[i], ...updates, updatedAt: now() }; save(list); return list[i]; },
async deletePost(id){ const list = load().filter(p=>p.id!==id); save(list); },
};