import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Instagram,
  Send,
  Globe2,
  Sparkles,
  CheckCircle2,
  MapPin,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ARTIST_CONFIG,
  FORM_CATEGORIES,
  FORM_SIZES,
  buildWhatsAppUrl,
} from '../config';
import ArtistAvatar from '../components/ArtistAvatar';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    category: FORM_CATEGORIES[0],
    size: FORM_SIZES[1],
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.message.trim()) next.message = 'Please share a few details about your artwork idea.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello ${ARTIST_CONFIG.name} (${ARTIST_CONFIG.handle})!`,
      `I would like to inquire about a custom artwork commission:`,
      ``,
      `• *Name:* ${form.name.trim()}`,
      `• *Art Category:* ${form.category}`,
      `• *Preferred Size:* ${form.size}`,
      form.location.trim() ? `• *Location / City:* ${form.location.trim()}` : null,
      `• *Reference / Details:* ${form.message.trim()}`,
      ``,
      `Sent via ponhari_arts portfolio ✨`,
    ].filter((line) => line !== null);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  return (
    <div className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Artist Contact Card & Instagram DM Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-amber-200">
                <Sparkles className="w-3.5 h-3.5" />
                Open for Custom Orders
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                Commission Your{' '}
                <span className="text-prism">Custom Art</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                Turn a cherished portrait, devotional blessing, or dream vehicle into a
                hand-stippled glass masterpiece. Fill in the form and it opens directly in
                WhatsApp with your inquiry pre-filled.
              </p>
            </div>

            {/* Artist quick info glass card */}
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <div className="flex items-center gap-4">
                <ArtistAvatar size="md" />
                <div>
                  <h2 className="font-display font-bold text-xl text-white">
                    {ARTIST_CONFIG.name}
                  </h2>
                  <p className="text-sm text-cyan-300">{ARTIST_CONFIG.handle}</p>
                  <p className="text-xs text-slate-400 mt-1">&ldquo;{ARTIST_CONFIG.tagline}&rdquo;</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10 text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      WhatsApp Direct
                    </div>
                    <a
                      href={buildWhatsAppUrl(`Hi ${ARTIST_CONFIG.name}!`)}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold hover:text-emerald-300 transition-colors"
                    >
                      {ARTIST_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                    <Globe2 className="w-4 h-4 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      Shipping
                    </div>
                    <div className="font-semibold">{ARTIST_CONFIG.shippingLabel}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">
                      Studio Base
                    </div>
                    <div className="font-semibold">{ARTIST_CONFIG.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Instagram DM Card */}
            <a
              href={ARTIST_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group block relative rounded-3xl overflow-hidden p-[1.5px] transition-transform hover:-translate-y-1"
              style={{
                background:
                  'linear-gradient(135deg, #ec4899, #f59e0b, #6366f1, #06b6d4)',
              }}
            >
              <div className="rounded-[22px] bg-[#0b0c15]/95 p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 via-amber-500 to-indigo-500 flex items-center justify-center shadow-lg">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-base text-white">
                      Prefer Instagram DM?
                    </div>
                    <div className="text-xs text-slate-300">
                      Message <span className="text-pink-300 font-semibold">{ARTIST_CONFIG.handle}</span> for reels &amp; quick quotes
                    </div>
                  </div>
                </div>
                <Send className="w-4 h-4 text-pink-300 group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </a>
          </motion.div>

          {/* Right Column: Commission Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative glass-panel rounded-3xl overflow-hidden p-6 sm:p-8 lg:p-10 space-y-6"
            >
              <div
                className="h-[3px] absolute top-0 inset-x-0"
                style={{
                  background:
                    'linear-gradient(90deg, #06b6d4, #10b981, #f59e0b, #6366f1, #ec4899)',
                }}
              />

              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Artwork Inquiry Details
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Required fields are marked with <span className="text-cyan-300">*</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="commission-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Your Name <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="commission-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g. Karthik Sundaram"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-white/[0.05] border ${
                      errors.name ? 'border-rose-400' : 'border-white/15 focus:border-cyan-400'
                    } text-white placeholder:text-slate-500 outline-none transition-colors`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                {/* Art Category */}
                <div className="space-y-2">
                  <label
                    htmlFor="commission-category"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Art Category
                  </label>
                  <select
                    id="commission-category"
                    value={form.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#0e101c] border border-white/15 focus:border-cyan-400 text-white outline-none transition-colors cursor-pointer"
                  >
                    {FORM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0e101c] text-white">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Size */}
                <div className="space-y-2">
                  <label
                    htmlFor="commission-size"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Preferred Size
                  </label>
                  <select
                    id="commission-size"
                    value={form.size}
                    onChange={(e) => updateField('size', e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#0e101c] border border-white/15 focus:border-cyan-400 text-white outline-none transition-colors cursor-pointer"
                  >
                    {FORM_SIZES.map((sz) => (
                      <option key={sz} value={sz} className="bg-[#0e101c] text-white">
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location / City */}
                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="commission-location"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Location / City{' '}
                    <span className="text-slate-500 normal-case font-normal">
                      (for worldwide shipping quote)
                    </span>
                  </label>
                  <input
                    id="commission-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder="e.g. Chennai, India / Dubai, UAE / London, UK"
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 focus:border-cyan-400 text-white placeholder:text-slate-500 outline-none transition-colors"
                  />
                </div>

                {/* Message / Reference Details */}
                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="commission-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Message / Reference Details <span className="text-cyan-300">*</span>
                  </label>
                  <textarea
                    id="commission-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell me about the portrait, deity, vehicle, gift date, or any special framing idea..."
                    className={`w-full px-4 py-3.5 rounded-2xl bg-white/[0.05] border ${
                      errors.message ? 'border-rose-400' : 'border-white/15 focus:border-cyan-400'
                    } text-white placeholder:text-slate-500 outline-none transition-colors resize-y`}
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-300">{errors.message}</p>
                  )}
                </div>
              </div>

              {submitted && (
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-sm text-emerald-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Opening WhatsApp with your inquiry!</p>
                    <p className="text-xs text-emerald-200/80 mt-0.5">
                      You can attach your reference photo directly inside the WhatsApp chat.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm sm:text-base font-bold text-[#07070c] bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 hover:brightness-110 shadow-[0_12px_35px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                Send Commission Inquiry on WhatsApp
              </button>

              <p className="text-center text-xs text-slate-400">
                Direct WhatsApp destination:{' '}
                <span className="text-slate-200 font-medium">{ARTIST_CONFIG.whatsappDisplay}</span>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
