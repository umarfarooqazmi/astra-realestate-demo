import { site, type FeatureKey } from '../config/site.config';
import type { Project } from '../types';

// ── WhatsApp / phone ──────────────────────────────────────────────────────────
export type TemplateKey = keyof typeof site.whatsappTemplates;
export type TemplateVars = Partial<Record<'project' | 'bhk' | 'location' | 'name' | 'budget' | 'date', string>>;

export function fillTemplate(key: TemplateKey, vars: TemplateVars = {}) {
  const defaults: TemplateVars = { project: 'your projects', bhk: 'any configuration', location: 'your location', name: '', budget: 'Flexible', date: 'Flexible' };
  return site.whatsappTemplates[key].replace(/\{(\w+)\}/g, (_, k: keyof TemplateVars) => (vars[k] || defaults[k] || '').trim());
}

export function whatsappUrl(key: TemplateKey = 'general', vars: TemplateVars = {}, text?: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text ?? fillTemplate(key, vars))}`;
}

export const telUrl = () => `tel:${site.contact.phone}`;
export const mailUrl = (subject: string, body: string) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const projectVars = (p?: Project, bhk?: string): TemplateVars =>
  p ? { project: p.name, location: `${p.location.locality}, ${p.location.city}`, bhk: bhk || p.configuration } : {};

// ── Features ──────────────────────────────────────────────────────────────────
export const feature = (k: FeatureKey) => site.features[k];

// ── Formatting ────────────────────────────────────────────────────────────────
const nf = new Intl.NumberFormat(site.currency.locale, { maximumFractionDigits: 0 });
export const formatMoney = (n: number) => `${site.currency.symbol}${nf.format(Math.round(n))}`;
/** ₹1,18,00,000 → ₹1.18 Cr, ₹85,00,000 → ₹85 L */
export function formatShort(n: number) {
  if (n >= 1e7) return `${site.currency.symbol}${(n / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`;
  if (n >= 1e5) return `${site.currency.symbol}${(n / 1e5).toFixed(1).replace(/\.0$/, '')} L`;
  return formatMoney(n);
}
export const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

// ── EMI ───────────────────────────────────────────────────────────────────────
/** Reducing-balance EMI: P·r·(1+r)^n / ((1+r)^n − 1), r = monthly rate */
export function calcEmi(principal: number, annualRatePct: number, years: number) {
  const n = Math.round(years * 12);
  const r = annualRatePct / 12 / 100;
  if (principal <= 0 || n <= 0) return { emi: 0, total: 0, interest: 0 };
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  return { emi, total, interest: total - principal };
}

// ── Images ────────────────────────────────────────────────────────────────────
export const img = (base: string, size: 'lg' | 'sm' = 'lg') => (/\.(svg|png|jpe?g|webp)$/.test(base) ? base : `${base}${size === 'sm' ? '-sm' : ''}.webp`);

// ── Device / 3D capability ────────────────────────────────────────────────────
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

let webglCache: boolean | null = null;
export function hasWebGL() {
  if (webglCache !== null) return webglCache;
  try {
    const c = document.createElement('canvas');
    webglCache = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    webglCache = false;
  }
  return webglCache;
}

export function isLowEndDevice() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 3) return true;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 4) return true;
  return false;
}

export const isMobile = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

/** 3D is used only when enabled in config, WebGL exists, motion is allowed and the device is capable. `?3d=0|1` overrides for testing. */
export function canUse3D() {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(window.location.search).get('3d');
  if (q === '0') return false;
  if (!site.features.enable3D || !hasWebGL()) return false;
  if (q === '1') return true;
  return !prefersReducedMotion() && !isLowEndDevice();
}

// ── Theme ─────────────────────────────────────────────────────────────────────
const hexToChannels = (hex: string) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export function applyTheme() {
  const root = document.documentElement;
  Object.entries(site.theme.colors).forEach(([k, v]) => root.style.setProperty(`--c-${k}`, hexToChannels(v)));
  root.style.setProperty('--f-display', site.theme.fonts.display);
  root.style.setProperty('--f-body', site.theme.fonts.body);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = site.theme.fonts.googleFontsUrl;
  document.head.appendChild(link);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', site.theme.colors.stone);
}
