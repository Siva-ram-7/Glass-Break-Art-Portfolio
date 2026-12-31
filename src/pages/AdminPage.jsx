import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Copy,
  Check,
  RotateCcw,
  Eye,
  Instagram,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { ARTIST_CONFIG, CATEGORY_BADGE_STYLES } from '../config';
import {
  loadPosts,
  savePosts,
  resetPostsToDefault,
  hasCustomLocalPosts,
  resolveMediaUrl,
} from '../utils/postsStorage';

const ADMIN_CATEGORIES = ['Portraits', 'Devotional', 'Vehicles', 'Custom'];

const EMPTY_FORM = {
  title: '',
  category: 'Portraits',
  type: 'post',
  instagramUrl: '',
  thumbnail: '',
  caption: '',
  size: 'A3 Framed Glass',
  aspect: 'square',
};

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(
    () => window.sessionStorage.getItem('ponhari_admin_ok') === '1'
  );
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [posts, setPosts] = useState(() => loadPosts());
  const [form, setForm] = useState(EMPTY_FORM);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const [isCustom, setIsCustom] = useState(() => hasCustomLocalPosts());

  useEffect(() => {
    setIsCustom(hasCustomLocalPosts());
  }, [posts]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ARTIST_CONFIG.adminPin) {
      window.sessionStorage.setItem('ponhari_admin_ok', '1');
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect studio PIN. Please try again.');
    }
  };

  const handleLock = () => {
    window.sessionStorage.removeItem('ponhari_admin_ok');
    setUnlocked(false);
    setPinInput('');
  };

  const persist = (next) => {
    setPosts(next);
    savePosts(next);
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Please enter a title for the artwork.');
      return;
    }

    const newItem = {
      id: `item-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      type: form.type,
      instagramUrl: form.instagramUrl.trim() || ARTIST_CONFIG.instagramUrl,
      thumbnail: form.thumbnail.trim() || '/images/krishna-painting.jpg',
      caption: form.caption.trim() || `Handcrafted ${form.category.toLowerCase()} artwork by ${ARTIST_CONFIG.name}.`,
      size: form.size.trim() || 'Custom Size',
      aspect: form.aspect,
      featured: false,
    };

    const next = [newItem, ...posts];
    persist(next);
    setForm(EMPTY_FORM);
    showToast('Added! Saved locally for live preview on Home.');
  };

  const handleDelete = (id) => {
    const next = posts.filter((p) => p.id !== id);
    persist(next);
    showToast('Artwork removed from local preview.');
  };

  const handleMove = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= posts.length) return;
    const next = [...posts];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    persist(next);
  };

  const handleDownloadJson = () => {
    const json = JSON.stringify(posts, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'posts.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded posts.json!');
  };

  const handleCopyJson = async () => {
    const json = JSON.stringify(posts, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      showToast('Copied JSON to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not access clipboard—try Download JSON.');
    }
  };

  const handleReset = () => {
    if (!window.confirm('Reset local preview back to the default posts.json?')) return;
    const defaults = resetPostsToDefault();
    setPosts(defaults);
    showToast('Reset to default posts.json.');
  };

  // ==================== PIN LOCK SCREEN ====================
  if (!unlocked) {
    return (
      <div className="relative z-10 min-h-[82vh] flex items-center justify-center px-4 pt-28 pb-16">
        <motion.form
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          onSubmit={handleUnlock}
          className="w-full max-w-md glass-panel rounded-3xl p-8 space-y-6 text-center relative overflow-hidden"
        >
          <div
            className="h-[3px] absolute top-0 inset-x-0"
            style={{
              background:
                'linear-gradient(90deg, #06b6d4, #10b981, #f59e0b, #6366f1)',
            }}
          />

          <div className="w-16 h-16 rounded-2xl mx-auto bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-white/20 flex items-center justify-center">
            <Lock className="w-7 h-7 text-cyan-300" />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display font-extrabold text-2xl text-white">
              Studio Admin Access
            </h1>
            <p className="text-xs text-slate-400">
              Enter your PIN to manage {ARTIST_CONFIG.handle} gallery previews &amp; export{' '}
              <code className="text-cyan-300">posts.json</code>.
            </p>
          </div>

          <div className="space-y-2 text-left">
            <label htmlFor="admin-pin" className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Studio PIN
            </label>
            <input
              id="admin-pin"
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              placeholder="••••"
              className="w-full px-4 py-3.5 text-center text-xl tracking-[0.4em] font-mono rounded-2xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-white outline-none"
            />
            {pinError && <p className="text-xs text-rose-300 text-center">{pinError}</p>}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm text-[#07070c] bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 hover:brightness-110 transition-all cursor-pointer"
          >
            <Unlock className="w-4 h-4" />
            Unlock Studio Panel
          </button>

          <Link
            to="/"
            className="block text-xs text-slate-400 hover:text-white transition-colors"
          >
            ← Back to Public Gallery
          </Link>
        </motion.form>
      </div>
    );
  }

  // ==================== ADMIN DASHBOARD ====================
  return (
    <div className="relative z-10 pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Studio Content Manager
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {ARTIST_CONFIG.name} <span className="text-prism">Gallery Admin</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Changes save immediately to your browser&apos;s <code className="text-cyan-300">localStorage</code> for instant preview on Home.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white"
            >
              <Eye className="w-4 h-4 text-cyan-300" />
              Live Preview
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-300 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              Lock
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-[#0f172a]/95 border border-cyan-400/40 text-sm font-semibold text-cyan-100 shadow-2xl backdrop-blur-xl">
            {toast}
          </div>
        )}

        {/* Export Workflow Bar */}
        <div className="glass-panel rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                Export JSON Workflow
                {isCustom && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35">
                    Unsynced Draft
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Download or copy the updated JSON to replace <code className="text-slate-200">src/data/posts.json</code> before deploying.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#07070c] bg-gradient-to-r from-cyan-300 to-emerald-300 hover:brightness-110 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download posts.json
            </button>
            <button
              type="button"
              onClick={handleCopyJson}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 cursor-pointer"
              title="Reset to default posts.json"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Main 2-column layout: Add Form + Manage List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Add New Post / Reel Form */}
          <form
            onSubmit={handleAddPost}
            className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-4"
          >
            <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-cyan-300" />
              Add New Post / Reel
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Lord Murugan Glass Art"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-sm text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0e101c] border border-white/15 text-sm text-white outline-none"
                >
                  {ADMIN_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0e101c] border border-white/15 text-sm text-white outline-none"
                >
                  <option value="post">Post</option>
                  <option value="reel">Reel</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Size / Label</label>
                <input
                  type="text"
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  placeholder="A3 Framed Glass"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Card Aspect</label>
                <select
                  value={form.aspect}
                  onChange={(e) => setForm({ ...form, aspect: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0e101c] border border-white/15 text-sm text-white outline-none"
                >
                  <option value="square">Square</option>
                  <option value="tall">Tall (3:4)</option>
                  <option value="wide">Wide (4:3)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Instagram Post / Reel URL
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                placeholder="https://www.instagram.com/p/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-sm text-white outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Thumbnail Image URL (optional)
              </label>
              <input
                type="text"
                value={form.thumbnail}
                onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                placeholder="/images/my-art.jpg or https://..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-sm text-white outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Caption</label>
              <textarea
                rows={3}
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                placeholder="Short story behind this piece..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-sm text-white outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 hover:brightness-110 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add to Live Preview
            </button>
          </form>

          {/* Existing Items List */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-white">
                Manage Artworks ({posts.length})
              </h2>
              <span className="text-xs text-slate-400">Use arrows to reorder</span>
            </div>

            <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
              {posts.map((post, idx) => (
                <div
                  key={post.id}
                  className="flex items-center gap-3 sm:gap-4 p-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-colors"
                >
                  <img
                    src={resolveMediaUrl(post.thumbnail)}
                    alt={post.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-[#0b0c14] shrink-0 border border-white/10"
                  />

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          CATEGORY_BADGE_STYLES[post.category] ||
                          'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
                        }`}
                      >
                        {post.category}
                      </span>
                      {post.type === 'reel' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-500/20 text-pink-200 border border-pink-400/35">
                          REEL
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 truncate">
                      <Instagram className="w-3 h-3 shrink-0" />
                      <span className="truncate">{post.instagramUrl}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      disabled={idx === 0}
                      className="p-2 rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      disabled={idx === posts.length - 1}
                      className="p-2 rounded-lg text-slate-300 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="p-2 rounded-lg text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      aria-label="Delete artwork"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {posts.length === 0 && (
                <p className="text-center text-sm text-slate-400 py-10">
                  All items removed. Add a new artwork or click Reset to restore defaults.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
