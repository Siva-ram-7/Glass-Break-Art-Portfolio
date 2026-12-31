import defaultPosts from '../data/posts.json';
import { ARTIST_CONFIG } from '../config';

/**
 * Loads posts from localStorage if saved via Admin Panel, otherwise falls back to posts.json.
 */
export function loadPosts() {
  try {
    const raw = window.localStorage.getItem(ARTIST_CONFIG.storageKey);
    if (!raw) return defaultPosts;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return defaultPosts;
  } catch {
    return defaultPosts;
  }
}

export function savePosts(posts) {
  window.localStorage.setItem(ARTIST_CONFIG.storageKey, JSON.stringify(posts, null, 2));
  window.dispatchEvent(new CustomEvent('ponhari:posts-updated', { detail: posts }));
}

export function resetPostsToDefault() {
  window.localStorage.removeItem(ARTIST_CONFIG.storageKey);
  window.dispatchEvent(new CustomEvent('ponhari:posts-updated', { detail: defaultPosts }));
  return defaultPosts;
}

export function hasCustomLocalPosts() {
  try {
    return window.localStorage.getItem(ARTIST_CONFIG.storageKey) !== null;
  } catch {
    return false;
  }
}

export function resolveMediaUrl(src) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  const clean = src.startsWith('/') ? src.slice(1) : src;
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function isSpecificInstagramPostUrl(url) {
  if (!url) return false;
  return /instagram\.com\/(p|reel|reels|tv)\/[A-Za-z0-9_-]+/i.test(url);
}

export function getDefaultPosts() {
  return defaultPosts;
}
