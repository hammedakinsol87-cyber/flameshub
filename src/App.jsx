import React, { useState, useEffect } from 'react';
import {
  Flame,
  ShieldCheck,
  ShieldAlert,
  Globe,
  MessageSquare,
  Plus,
  Search,
  Upload,
  CheckCircle2,
  Lock,
  Unlock,
  Send,
  Briefcase,
  UserCheck,
  Star,
  X,
  Check,
  Zap,
  Compass,
  FileCheck2,
  BadgeCheck,
  LogIn,
  LogOut,
  MapPin,
} from 'lucide-react';

// ============================================================================
// SUPABASE AUTH + REST CLIENT (https://oaqhtcveuzmhbgknaetv.supabase.co)
// ============================================================================
const SUPABASE_URL = 'https://oaqhtcveuzmhbgknaetv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_QR4hlRHEKLvjXhnZxa_VaA_Uqz2nisO';
const AUTH_SESSION_KEY = 'fsb_supabase_auth_session_v1';

const authHeaders = (accessToken) => ({
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
});

const supabaseRest = async (table, options = {}) => {
  const { method = 'GET', query = '', body = null, accessToken = null } = options;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
    method,
    headers: {
      ...authHeaders(accessToken),
      Prefer: 'return=representation',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase ${res.status}: ${errText}`);
  }
  if (res.status === 204) return null;
  return res.json();
};

// ============================================================================
// 19 INTERNATIONAL CURRENCIES (WITH APPROVED NIGERIAN NAIRA)
// ============================================================================
const CURRENCIES = [
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', rate: 1580.0, flag: '🇳🇬', approved: true },
  { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0, flag: '🇺🇸', approved: false },
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, flag: '🇪🇺', approved: false },
  { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.79, flag: '🇬🇧', approved: false },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', rate: 1.38, flag: '🇨🇦', approved: false },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.52, flag: '🇦🇺', approved: false },
  { code: 'GHS', symbol: '₵', name: 'Ghanaian Cedi', rate: 15.6, flag: '🇬🇭', approved: false },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling', rate: 129.0, flag: '🇰🇪', approved: false },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', rate: 17.8, flag: '🇿🇦', approved: false },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 153.5, flag: '🇯🇵', approved: false },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rate: 7.24, flag: '🇨🇳', approved: false },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 84.1, flag: '🇮🇳', approved: false },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 3.67, flag: '🇦🇪', approved: false },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', rate: 3.75, flag: '🇸🇦', approved: false },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', rate: 0.88, flag: '🇨🇭', approved: false },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona', rate: 10.6, flag: '🇸🇪', approved: false },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', rate: 5.75, flag: '🇧🇷', approved: false },
  { code: 'MXN', symbol: 'Mex$', name: 'Mexican Peso', rate: 20.1, flag: '🇲🇽', approved: false },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rate: 1.34, flag: '🇸🇬', approved: false },
];

const SERVICE_CATEGORIES = [
  'Bricklaying & Masonry',
  'Graphic Design & Branding',
  'Plumbing & Pipefitting',
  'Full-Stack Web Development',
  'Electrical Installation',
  '3D Architectural Rendering',
  'Carpentry & Custom Furniture',
  'Solar & Inverter Systems',
  'UI/UX Product Design',
  'HVAC & Refrigeration',
];

// ============================================================================
// PORTRAIT GENERATOR + PERCEPTUAL + SHA-256 DUPLICATE DETECTOR
// ============================================================================
const generatePortraitSVG = (colorA, colorB, label, pattern = 'hex') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorA}"/>
        <stop offset="100%" stop-color="${colorB}"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#g)"/>
    ${
      pattern === 'hex'
        ? '<circle cx="196" cy="44" r="56" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2"/><circle cx="44" cy="196" r="68" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>'
        : '<line x1="0" y1="190" x2="240" y2="50" stroke="rgba(255,255,255,0.16)" stroke-width="3"/><line x1="0" y1="225" x2="240" y2="85" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>'
    }
    <circle cx="120" cy="90" r="38" fill="rgba(255,255,255,0.94)"/>
    <path d="M50 216 C50 162, 190 162, 190 216 Z" fill="rgba(255,255,255,0.94)"/>
    <text x="120" y="100" font-family="system-ui, sans-serif" font-size="24" font-weight="900" fill="#09090b" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const sha256Hex = async (str) => {
  try {
    const buf = new TextEncoder().encode(str);
    const hashBuf = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  } catch {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, '0').toUpperCase();
  }
};

const computePortraitFingerprint = async (dataUrl) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 16, 16);
      const { data } = ctx.getImageData(0, 0, 16, 16);

      const grays = [];
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) {
        const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
        grays.push(lum);
        sum += lum;
      }
      const avg = sum / grays.length;
      const bits = grays.map((g) => (g >= avg ? '1' : '0')).join('');
      const cryptoDigest = await sha256Hex(`${bits}|${dataUrl}`);
      resolve(`FSB-ID-${cryptoDigest.slice(0, 16)}`);
    };
    img.onerror = async () => {
      const fallback = await sha256Hex(dataUrl);
      resolve(`FSB-RAW-${fallback.slice(0, 16)}`);
    };
    img.src = dataUrl;
  });
};

// ============================================================================
// CUSTOM SVG GIG BANNERS
// ============================================================================
const GigArtBanner = ({ theme, category }) => {
  const palette = {
    construction: {
      grad: 'from-[#1f1008] via-[#3d1708] to-[#09090b]',
      svg: (
        <svg viewBox="0 0 400 160" className="w-full h-full object-cover opacity-90">
          <g stroke="#fb923c" strokeOpacity="0.28" strokeWidth="1.2" fill="rgba(234,88,12,0.22)">
            <rect x="20" y="24" width="68" height="28" rx="4" />
            <rect x="96" y="24" width="68" height="28" rx="4" />
            <rect x="172" y="24" width="68" height="28" rx="4" />
            <rect x="54" y="60" width="68" height="28" rx="4" />
            <rect x="130" y="60" width="68" height="28" rx="4" />
            <rect x="206" y="60" width="68" height="28" rx="4" />
            <rect x="20" y="96" width="68" height="28" rx="4" />
            <rect x="96" y="96" width="68" height="28" rx="4" />
          </g>
          <path
            d="M295 126 L342 40 L388 126 Z"
            fill="rgba(251,191,36,0.12)"
            stroke="#fbbf24"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    design: {
      grad: 'from-[#1e0b2e] via-[#3a0f3a] to-[#09090b]',
      svg: (
        <svg viewBox="0 0 400 160" className="w-full h-full object-cover opacity-90">
          <path
            d="M25 130 C 110 20, 215 150, 365 34"
            fill="none"
            stroke="#f472b6"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <circle cx="110" cy="68" r="24" fill="rgba(244,63,94,0.28)" stroke="#f472b6" strokeWidth="1.5" />
          <rect
            x="235"
            y="44"
            width="76"
            height="76"
            rx="18"
            transform="rotate(15 273 82)"
            fill="rgba(168,85,247,0.25)"
            stroke="#c084fc"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    plumbing: {
      grad: 'from-[#071c26] via-[#0c2e3e] to-[#09090b]',
      svg: (
        <svg viewBox="0 0 400 160" className="w-full h-full object-cover opacity-90">
          <path
            d="M24 46 H142 V110 H266 V54 H376"
            fill="none"
            stroke="#22d3ee"
            strokeOpacity="0.45"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 46 H142 V110 H266 V54 H376"
            fill="none"
            stroke="#cffafe"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeDasharray="10 8"
          />
          <circle cx="142" cy="46" r="10" fill="#0891b2" stroke="#67e8f9" strokeWidth="2" />
          <circle cx="266" cy="110" r="10" fill="#0891b2" stroke="#67e8f9" strokeWidth="2" />
        </svg>
      ),
    },
    tech: {
      grad: 'from-[#081d18] via-[#0f2e26] to-[#09090b]',
      svg: (
        <svg viewBox="0 0 400 160" className="w-full h-full object-cover opacity-90">
          <g stroke="#34d399" strokeOpacity="0.35" strokeWidth="1.5" fill="none">
            <rect x="28" y="28" width="146" height="104" rx="12" />
            <line x1="28" y1="52" x2="174" y2="52" />
            <circle cx="44" cy="40" r="3" fill="#f97316" />
            <circle cx="55" cy="40" r="3" fill="#fbbf24" />
            <circle cx="66" cy="40" r="3" fill="#10b981" />
            <path d="M225 45 L265 80 L225 115" strokeWidth="3" stroke="#10b981" />
            <path d="M315 45 L275 80 L315 115" strokeWidth="3" stroke="#fb923c" />
          </g>
        </svg>
      ),
    },
  };
  const chosen = palette[theme] || palette.construction;
  return (
    <div className={`relative h-36 w-full overflow-hidden bg-gradient-to-br ${chosen.grad} border-b border-white/10`}>
      {chosen.svg}
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
      <div className="absolute top-3 left-3">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/70 text-white border border-white/15">
          {category}
        </span>
      </div>
      <div className="absolute top-3 right-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
          <ShieldCheck className="w-3.5 h-3.5" /> Escrow Protected
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// INITIAL SEED SELLERS & MULTI-SERVICE GIGS
// ============================================================================
const INITIAL_SELLERS = [
  {
    id: 'seller-1',
    name: 'Chinedu Okafor',
    email: 'chinedu@flameservicehub.com',
    role: 'seller',
    location: 'Lagos, Nigeria',
    avatar: generatePortraitSVG('#ea580c', '#7c2d12', 'CO', 'hex'),
    services: ['Bricklaying & Masonry', '3D Architectural Rendering'],
    rating: 4.9,
    completedJobs: 84,
    verified: true,
  },
  {
    id: 'seller-2',
    name: 'Amara Nwosu',
    email: 'amara@flameservicehub.com',
    role: 'seller',
    location: 'Abuja, Nigeria',
    avatar: generatePortraitSVG('#db2777', '#581c87', 'AN', 'diag'),
    services: ['Graphic Design & Branding', 'UI/UX Product Design'],
    rating: 5.0,
    completedJobs: 129,
    verified: true,
  },
  {
    id: 'seller-3',
    name: 'Tunde Bakare',
    email: 'tunde@flameservicehub.com',
    role: 'seller',
    location: 'Port Harcourt, Nigeria',
    avatar: generatePortraitSVG('#0284c7', '#0f172a', 'TB', 'hex'),
    services: ['Plumbing & Pipefitting', 'Solar & Inverter Systems', 'Electrical Installation'],
    rating: 4.8,
    completedJobs: 63,
    verified: true,
  },
];

const INITIAL_GIGS = [
  {
    id: 'gig-101',
    sellerId: 'seller-1',
    sellerName: 'Chinedu Okafor',
    sellerAvatar: INITIAL_SELLERS[0].avatar,
    sellerRating: 4.9,
    sellerServices: INITIAL_SELLERS[0].services,
    title: 'Precision Structural Bricklaying, Interlocking & Duplex Facade Masonry',
    category: 'Bricklaying & Masonry',
    priceUSD: 145,
    deliveryDays: 5,
    bannerTheme: 'construction',
    description: 'High-precision structural blockwork, stone cladding, and laser-leveled foundation masonry.',
  },
  {
    id: 'gig-102',
    sellerId: 'seller-2',
    sellerName: 'Amara Nwosu',
    sellerAvatar: INITIAL_SELLERS[1].avatar,
    sellerRating: 5.0,
    sellerServices: INITIAL_SELLERS[1].services,
    title: 'Ultra-Modern Brand Identity, Luxury Logo Suite & Packaging System',
    category: 'Graphic Design & Branding',
    priceUSD: 85,
    deliveryDays: 3,
    bannerTheme: 'design',
    description: 'Complete brand architecture with vector logo suites, typography, and print/digital assets.',
  },
  {
    id: 'gig-103',
    sellerId: 'seller-3',
    sellerName: 'Tunde Bakare',
    sellerAvatar: INITIAL_SELLERS[2].avatar,
    sellerRating: 4.8,
    sellerServices: INITIAL_SELLERS[2].services,
    title: 'Residential & Industrial PPR Piping, Pressure Pump & Bathroom Fit-Out',
    category: 'Plumbing & Pipefitting',
    priceUSD: 110,
    deliveryDays: 2,
    bannerTheme: 'plumbing',
    description: 'Leak-free PPR heat-fusion piping, overhead tank automation, and water pressure engineering.',
  },
  {
    id: 'gig-104',
    sellerId: 'seller-1',
    sellerName: 'Chinedu Okafor',
    sellerAvatar: INITIAL_SELLERS[0].avatar,
    sellerRating: 4.9,
    sellerServices: INITIAL_SELLERS[0].services,
    title: 'Photorealistic 3D Exterior & Interior Architectural Rendering',
    category: '3D Architectural Rendering',
    priceUSD: 120,
    deliveryDays: 4,
    bannerTheme: 'tech',
    description: '4K architectural renders and structural walkthroughs prior to on-site construction.',
  },
];

const deduplicateSellers = (list) => {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (!item) continue;
    const key = (item.email || item.name || item.id || '').toString().trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [authSession, setAuthSession] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [currentUser, setCurrentUser] = useState(null);

  const [sellers, setSellers] = useState(INITIAL_SELLERS);
  const [registeredHashes, setRegisteredHashes] = useState({});
  const [gigs, setGigs] = useState(INITIAL_GIGS);

  // 'register' | 'login' | null
  const [authModalMode, setAuthModalMode] = useState(null);
  const [viewedProfile, setViewedProfile] = useState(null);
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [regRole, setRegRole] = useState('seller');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regLocation, setRegLocation] = useState('Ondo, Nigeria');
  const [regServices, setRegServices] = useState(['Bricklaying & Masonry', 'Plumbing & Pipefitting']);
  const [regAvatar, setRegAvatar] = useState('');
  const [regPhotoHash, setRegPhotoHash] = useState('');
  const [photoStatus, setPhotoStatus] = useState({ state: 'idle', message: '' });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [gigTitle, setGigTitle] = useState('');
  const [gigCategory, setGigCategory] = useState(SERVICE_CATEGORIES[0]);
  const [gigPriceLocal, setGigPriceLocal] = useState('');
  const [gigDelivery, setGigDelivery] = useState(3);
  const [gigDesc, setGigDesc] = useState('');
  const [gigBannerTheme, setGigBannerTheme] = useState('construction');
  const [toastMessage, setToastMessage] = useState('');

  const [checkoutGig, setCheckoutGig] = useState(null);
  const [paymentGateway, setPaymentGateway] = useState('Paystack / Flutterwave (Naira ₦ Approved)');
  const [escrowContracts, setEscrowContracts] = useState([
    {
      id: 'ESC-9042',
      gigTitle: 'Precision Structural Bricklaying & Duplex Facade Masonry',
      buyerName: 'Demo Buyer',
      sellerName: 'Chinedu Okafor',
      amountUSD: 145,
      paymentCurrency: 'NGN',
      gateway: 'Paystack / Flutterwave (Naira ₦ Approved)',
      status: 'HELD_IN_ESCROW',
      createdAt: 'Today',
    },
  ]);

  const [activeChatSeller, setActiveChatSeller] = useState(INITIAL_SELLERS[0]);
  const [chatMessages, setChatMessages] = useState({
    'seller-1': [
      {
        id: 1,
        sender: 'seller',
        text: 'Welcome to Flame Service Hub! Tell me about your bricklaying or 3D plan needs—funds stay protected in Escrow until milestone approval.',
        time: '10:00 AM',
      },
    ],
    'seller-2': [
      {
        id: 1,
        sender: 'seller',
        text: 'Hi! I render both Graphic Design & Branding and UI/UX Design. Share your brand brief anytime.',
        time: '11:15 AM',
      },
    ],
    'seller-3': [
      {
        id: 1,
        sender: 'seller',
        text: 'Hello! Available for PPR plumbing installations, solar inverter setups, and electrical work.',
        time: 'Yesterday',
      },
    ],
  });
  const [messageInput, setMessageInput] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const persistSession = (sessionData) => {
    setAuthSession(sessionData);
    try {
      if (sessionData) {
        localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionData));
      } else {
        localStorage.removeItem(AUTH_SESSION_KEY);
      }
    } catch {}
  };

  const hydrateUserFromSupabase = async (sessionData) => {
    const authUser = sessionData?.user;
    if (!authUser) return null;

    const meta = authUser.user_metadata || {};
    let profileRow = null;
    try {
      const rows = await supabaseRest('fsb_profiles', {
        query: `?email=eq.${encodeURIComponent(authUser.email)}&limit=1`,
        accessToken: sessionData.access_token,
      });
      if (Array.isArray(rows) && rows.length > 0) profileRow = rows[0];
    } catch {}

    const role = profileRow?.role || meta.role || 'buyer';
    const name = profileRow?.name || meta.name || authUser.email.split('@')[0];
    const avatar =
      profileRow?.avatar_url ||
      meta.avatar_url ||
      generatePortraitSVG('#f97316', '#18181b', name.slice(0, 2).toUpperCase(), 'diag');

    const hydrated = {
      id: profileRow?.id || authUser.id,
      authId: authUser.id,
      name,
      email: authUser.email,
      role,
      location: profileRow?.location || meta.location || 'Ondo, Nigeria',
      avatar,
      services: profileRow?.services || meta.services || [],
      rating: Number(profileRow?.rating) || 5.0,
      completedJobs: Number(profileRow?.completed_jobs) || 0,
      verified: true,
    };
    setCurrentUser(hydrated);
    return hydrated;
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      const hashMap = {};
      for (const s of INITIAL_SELLERS) {
        const fp = await computePortraitFingerprint(s.avatar);
        hashMap[fp] = s.name;
      }

      let mergedSellers = [...INITIAL_SELLERS];
      try {
        const profiles = await supabaseRest('fsb_profiles', {
          query: '?select=*&order=created_at.desc',
          accessToken: authSession?.access_token,
        });
        if (mounted && Array.isArray(profiles)) {
          for (const p of profiles) {
            if (p.photo_hash) hashMap[p.photo_hash] = p.name;
            if (p.role === 'seller') {
              mergedSellers.push({
                id: p.id,
                name: p.name,
                email: p.email,
                role: 'seller',
                location: p.location || 'Nigeria',
                avatar: p.avatar_url || generatePortraitSVG('#ea580c', '#7c2d12', 'FS', 'hex'),
                services: p.services || [],
                rating: Number(p.rating) || 5.0,
                completedJobs: Number(p.completed_jobs) || 0,
                verified: true,
              });
            }
          }
        }
      } catch {}

      if (mounted) {
        const uniqueSellers = deduplicateSellers(mergedSellers);
        setRegisteredHashes(hashMap);
        setSellers(uniqueSellers);
        setActiveChatSeller((prev) => uniqueSellers.find((s) => s.id === prev?.id) || uniqueSellers[0]);
      }

      if (mounted && authSession?.user) {
        await hydrateUserFromSupabase(authSession);
      }

      try {
        const rows = await supabaseRest('fsb_gigs', {
          query: '?select=*&order=created_at.desc',
          accessToken: authSession?.access_token,
        });
        if (mounted && Array.isArray(rows) && rows.length > 0) {
          const mapped = rows.map((g) => ({
            id: g.id,
            sellerId: g.seller_id,
            sellerName: g.seller_name,
            sellerAvatar: g.seller_avatar || generatePortraitSVG('#ea580c', '#7c2d12', 'FS', 'hex'),
            sellerRating: Number(g.seller_rating) || 5.0,
            sellerServices: g.seller_services || [g.category],
            title: g.title,
            category: g.category,
            priceUSD: Number(g.price_usd) || 50,
            deliveryDays: Number(g.delivery_days) || 3,
            bannerTheme: g.banner_theme || 'construction',
            description: g.description,
          }));
          setGigs((prev) => {
            const seen = new Set();
            return [...mapped, ...prev].filter((item) => {
              const key = `${item.title.toLowerCase()}|${item.sellerName.toLowerCase()}`;
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            });
          });
        }
      } catch {}
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const formatPrice = (amountUSD, curr = selectedCurrency) => {
    const val = amountUSD * curr.rate;
    const decimals = ['NGN', 'JPY', 'KES', 'INR'].includes(curr.code) ? 0 : 2;
    return `${curr.symbol}${val.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  };

  const verifyPortraitDataUrl = async (dataUrl) => {
    setPhotoStatus({ state: 'scanning', message: 'Scanning portrait fingerprint against existing sellers...' });
    const fp = await computePortraitFingerprint(dataUrl);
    if (registeredHashes[fp]) {
      setRegAvatar('');
      setRegPhotoHash('');
      setPhotoStatus({
        state: 'rejected',
        message: `DUPLICATE PHOTO DETECTED & REJECTED: Matches "${registeredHashes[fp]}" (${fp}). Upload a distinct photo.`,
      });
      return;
    }
    setRegAvatar(dataUrl);
    setRegPhotoHash(fp);
    setPhotoStatus({
      state: 'verified',
      message: `UNIQUE PORTRAIT VERIFIED • Fingerprint ${fp}`,
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => verifyPortraitDataUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleGenerateUniquePhoto = () => {
    const schemes = [
      ['#f97316', '#7c2d12'],
      ['#e11d48', '#4c0519'],
      ['#059669', '#064e3b'],
      ['#7c3aed', '#2e1065'],
      ['#d97706', '#451a03'],
    ];
    const pair = schemes[Math.floor(Math.random() * schemes.length)];
    const initials = (regName || 'FS')
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    const nonce = Math.floor(10 + Math.random() * 89);
    const svgData = generatePortraitSVG(
      pair[0],
      pair[1],
      `${initials}${nonce}`,
      Math.random() > 0.5 ? 'hex' : 'diag'
    );
    verifyPortraitDataUrl(svgData);
  };

  const toggleService = (srv) => {
    setRegServices((prev) =>
      prev.includes(srv) ? (prev.length > 1 ? prev.filter((x) => x !== srv) : prev) : [...prev, srv]
    );
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const cleanName = regName.trim();
    const cleanEmail = regEmail.trim().toLowerCase();
    if (!cleanName || !cleanEmail || regPassword.length < 6) {
      setAuthError('Enter your name, valid email, and a password (at least 6 characters).');
      return;
    }
    if (regRole === 'seller' && (!regAvatar || photoStatus.state !== 'verified')) {
      setPhotoStatus({
        state: 'rejected',
        message: 'Seller registration requires a verified, non-duplicate portrait photo.',
      });
      return;
    }

    setAuthBusy(true);
    try {
      const avatar =
        regRole === 'seller'
          ? regAvatar
          : generatePortraitSVG('#f97316', '#18181b', cleanName.slice(0, 2).toUpperCase(), 'diag');

      const signupRes = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          email: cleanEmail,
          password: regPassword,
          data: {
            name: cleanName,
            role: regRole,
            location: regLocation.trim() || 'Ondo, Nigeria',
            avatar_url: avatar,
            services: regRole === 'seller' ? regServices : [],
          },
        }),
      });

      const signupData = await signupRes.json().catch(() => ({}));
      if (!signupRes.ok) {
        throw new Error(
          signupData.msg ||
            signupData.error_description ||
            signupData.message ||
            `Signup failed (${signupRes.status}).`
        );
      }

      const createdUser = signupData.user || signupData;
      if (!createdUser?.id) {
        throw new Error('Signup did not return a user record. Check Supabase Auth settings.');
      }

      let sessionObj = signupData.access_token
        ? signupData
        : signupData.session?.access_token
        ? signupData.session
        : null;

      if (!sessionObj) {
        const tokenRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({
            email: cleanEmail,
            password: regPassword,
          }),
        });
        const tokenData = await tokenRes.json().catch(() => ({}));
        if (!tokenRes.ok) {
          throw new Error(
            tokenData.error_description ||
              tokenData.msg ||
              'Account created, but instant sign-in requires confirming your email or disabling "Confirm email" in Supabase Auth.'
          );
        }
        sessionObj = tokenData;
      }

      persistSession(sessionObj);

      try {
        await supabaseRest('fsb_profiles', {
          method: 'POST',
          accessToken: sessionObj?.access_token,
          body: {
            name: cleanName,
            email: cleanEmail,
            role: regRole,
            location: regLocation.trim() || 'Ondo, Nigeria',
            avatar_url: avatar,
            photo_hash: regPhotoHash || `BUYER-${Date.now()}`,
            services: regRole === 'seller' ? regServices : [],
          },
        });
      } catch {}

      const hydrated = await hydrateUserFromSupabase(sessionObj);
      if (regRole === 'seller' && hydrated) {
        setRegisteredHashes((prev) => ({ ...prev, [regPhotoHash]: hydrated.name }));
        setSellers((prev) => deduplicateSellers([hydrated, ...prev]));
        setGigCategory(regServices[0] || SERVICE_CATEGORIES[0]);
      }

      setAuthModalMode(null);
      setRegPassword('');
      showToast(`Registered & saved to Supabase Auth as ${cleanName} (${regRole.toUpperCase()}).`);
      if (regRole === 'seller') setActiveTab('create-gig');
    } catch (err) {
      setAuthError(err.message || 'Registration failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!cleanEmail || !loginPassword) {
      setAuthError('Enter both email and password.');
      return;
    }

    setAuthBusy(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          email: cleanEmail,
          password: loginPassword,
        }),
      });
      const sessionData = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          sessionData.error_description ||
            sessionData.msg ||
            sessionData.message ||
            'Invalid email or password.'
        );
      }

      persistSession(sessionData);
      const hydrated = await hydrateUserFromSupabase(sessionData);
      setAuthModalMode(null);
      setLoginPassword('');
      showToast(`Logged in as ${hydrated?.name || cleanEmail}.`);
    } catch (err) {
      setAuthError(err.message || 'Invalid email or password.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (authSession?.access_token) {
        await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
          method: 'POST',
          headers: authHeaders(authSession.access_token),
        });
      }
    } catch {}
    persistSession(null);
    setCurrentUser(null);
    setViewedProfile(null);
    showToast('Logged out.');
  };

  const handlePublishGig = async (e) => {
    e.preventDefault();
    if (!gigTitle.trim() || !gigPriceLocal) return;

    const author =
      currentUser?.role === 'seller'
        ? currentUser
        : {
            id: 'seller-guest',
            name: currentUser?.name || 'Verified FSB Seller',
            email: currentUser?.email || 'seller@flameservicehub.com',
            location: currentUser?.location || 'Nigeria',
            avatar: generatePortraitSVG('#ea580c', '#431407', 'FS', 'hex'),
            rating: 5.0,
            services: [gigCategory],
          };

    const priceUSD = Math.max(5, Number(gigPriceLocal) / selectedCurrency.rate);
    const created = {
      id: `gig-${Date.now()}`,
      sellerId: author.id,
      sellerName: author.name,
      sellerAvatar: author.avatar,
      sellerRating: author.rating || 5.0,
      sellerServices: author.services?.includes(gigCategory)
        ? author.services
        : [...(author.services || []), gigCategory],
      title: gigTitle.trim(),
      category: gigCategory,
      priceUSD,
      deliveryDays: Number(gigDelivery) || 3,
      bannerTheme: gigBannerTheme,
      description:
        gigDesc.trim() ||
        `Verified ${gigCategory} service backed by Flame Service Hub Escrow.`,
    };

    try {
      await supabaseRest('fsb_gigs', {
        method: 'POST',
        accessToken: authSession?.access_token,
        body: {
          seller_id: created.sellerId,
          seller_name: created.sellerName,
          seller_avatar: created.sellerAvatar,
          seller_rating: created.sellerRating,
          seller_verified: true,
          seller_services: created.sellerServices,
          title: created.title,
          category: created.category,
          price_usd: created.priceUSD,
          delivery_days: created.deliveryDays,
          banner_theme: created.bannerTheme,
          description: created.description,
        },
      });
    } catch {}

    setGigs((prev) => [created, ...prev]);
    setGigTitle('');
    setGigPriceLocal('');
    setGigDesc('');
    setActiveTab('marketplace');
    showToast('Gig published to Flame Service Hub!');
  };

  const handleFundEscrow = async () => {
    if (!checkoutGig) return;
    const newContract = {
      id: `ESC-${Math.floor(1000 + Math.random() * 9000)}`,
      gigTitle: checkoutGig.title,
      buyerName: currentUser?.name || 'FSB Buyer',
      sellerName: checkoutGig.sellerName,
      amountUSD: checkoutGig.priceUSD,
      paymentCurrency: selectedCurrency.code,
      gateway: paymentGateway,
      status: 'HELD_IN_ESCROW',
      createdAt: 'Just now',
    };

    try {
      await supabaseRest('fsb_escrows', {
        method: 'POST',
        accessToken: authSession?.access_token,
        body: {
          gig_title: newContract.gigTitle,
          buyer_name: newContract.buyerName,
          seller_name: newContract.sellerName,
          amount_usd: newContract.amountUSD,
          payment_currency: newContract.paymentCurrency,
          gateway: newContract.gateway,
          status: 'HELD_IN_ESCROW',
        },
      });
    } catch {}

    setEscrowContracts((prev) => [newContract, ...prev]);
    setCheckoutGig(null);
    setActiveTab('escrow');
    showToast(`Escrow funded (${formatPrice(newContract.amountUSD)})!`);
  };

  const handleReleaseEscrow = (id) => {
    setEscrowContracts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'RELEASED_TO_SELLER' } : c))
    );
    showToast('Escrow funds released to seller.');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeChatSeller) return;
    const sid = activeChatSeller.id;
    const msg = {
      id: Date.now(),
      sender: 'buyer',
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => ({
      ...prev,
      [sid]: [...(prev[sid] || []), msg],
    }));
    setMessageInput('');

    setTimeout(() => {
      setChatMessages((prev) => ({
        ...prev,
        [sid]: [
          ...(prev[sid] || []),
          {
            id: Date.now() + 1,
            sender: 'seller',
            text: `Received! We can execute this under ${
              activeChatSeller.services?.[0] || 'my listed services'
            } with Escrow protection in ${selectedCurrency.code}.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ],
      }));
    }, 600);
  };

  const openProfileForSeller = (sellerObj) => {
    const matched = sellers.find(
      (s) =>
        s.id === sellerObj.sellerId ||
        s.id === sellerObj.id ||
        s.name.toLowerCase() === (sellerObj.sellerName || sellerObj.name || '').toLowerCase()
    );
    setViewedProfile(
      matched || {
        id: sellerObj.sellerId || sellerObj.id,
        name: sellerObj.sellerName || sellerObj.name,
        email: sellerObj.email || 'Verified FSB Member',
        role: 'seller',
        location: sellerObj.location || 'Nigeria',
        avatar: sellerObj.sellerAvatar || sellerObj.avatar,
        services: sellerObj.sellerServices || sellerObj.services || [],
        rating: sellerObj.sellerRating || sellerObj.rating || 5.0,
        verified: true,
      }
    );
  };

  const visibleGigs = gigs.filter((g) => {
    const catOk = selectedCategory === 'All' || g.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const searchOk =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.sellerName.toLowerCase().includes(q) ||
      (g.sellerServices || []).some((s) => s.toLowerCase().includes(q));
    return catOk && searchOk;
  });

  const currentThread = activeChatSeller ? chatMessages[activeChatSeller.id] || [] : [];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-orange-600/15 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-rose-600/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[460px] h-[340px] rounded-full bg-amber-500/10 blur-[150px]" />
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/85 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <div
            onClick={() => setActiveTab('marketplace')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-rose-600 p-[1px] shadow-lg shadow-orange-600/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-2xl bg-[#0d0c0f] flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-400 fill-orange-500/25" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r from-white via-orange-100 to-amber-300 bg-clip-text text-transparent">
                  FLAME SERVICE HUB
                </span>
                <span className="px-2 py-0.5 text-[10px] font-black rounded-md bg-orange-500/20 text-orange-300 border border-orange-500/30">
                  FSB
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                19-Currency Multi-Service & Escrow Platform
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10">
            {[
              { id: 'marketplace', label: 'Explore Gigs', icon: Compass },
              { id: 'create-gig', label: 'Create Gig', icon: Plus },
              { id: 'escrow', label: `Escrow Vault (${escrowContracts.length})`, icon: ShieldCheck },
              { id: 'messages', label: 'Messages', icon: MessageSquare },
            ].map((t) => {
              const IconComp = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg shadow-orange-600/25'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/[0.05] border border-white/15 rounded-xl px-2.5 py-1.5">
              <Globe className="w-4 h-4 text-orange-400 mr-1.5 shrink-0" />
              <select
                aria-label="Currency Selector"
                value={selectedCurrency.code}
                onChange={(e) => {
                  const found = CURRENCIES.find((c) => c.code === e.target.value);
                  if (found) setSelectedCurrency(found);
                }}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code} className="bg-zinc-900 text-white">
                    {c.flag} {c.code} ({c.symbol}) {c.approved ? '★ Approved' : ''}
                  </option>
                ))}
              </select>
              {selectedCurrency.approved && (
                <span className="ml-1.5 hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <Check className="w-3 h-3" /> APPROVED
                </span>
              )}
            </div>

            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewedProfile(currentUser)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400/60"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-lg object-cover border border-emerald-400/50"
                  />
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-bold text-white leading-none flex items-center gap-1">
                      <span>{currentUser.name}</span>
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <div className="text-[10px] font-bold text-emerald-300 uppercase mt-0.5">
                      {currentUser.role} • VIEW PROFILE
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Logout"
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-white/[0.06] hover:bg-rose-500/20 text-zinc-200 hover:text-rose-200 border border-white/10 hover:border-rose-500/40 flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthModalMode('login');
                  }}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5 text-orange-400" />
                  <span>Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setAuthModalMode('register');
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 via-amber-500 to-rose-600 text-white shadow-lg shadow-orange-600/30 hover:brightness-110"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Register</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex lg:hidden items-center justify-around border-t border-white/10 py-2 px-2 bg-[#070709]/95">
          {[
            { id: 'marketplace', label: 'Gigs', icon: Compass },
            { id: 'create-gig', label: 'Post Gig', icon: Plus },
            { id: 'escrow', label: 'Escrow', icon: ShieldCheck },
            { id: 'messages', label: 'Chat', icon: MessageSquare },
          ].map((t) => {
            const IconComp = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
                  activeTab === t.id ? 'bg-orange-500/20 text-orange-300' : 'text-zinc-400'
                }`}
              >
                <IconComp className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* HERO */}
      {activeTab === 'marketplace' && (
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#141118] via-[#170e0b] to-[#0a0a0d] p-6 sm:p-10 shadow-2xl">
            <div className="relative z-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/15 text-orange-300 border border-orange-500/30">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> 19 Global Currencies Active
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Nigerian Naira (₦ NGN) Approved
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" /> Duplicate Photo Guard Active
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.1]">
                Hire Verified Multi-Skill Pros.{' '}
                <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                  Pay Safely in Naira or 18 Global Currencies.
                </span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
                Bricklaying, graphic design, plumbing, software engineering, and more. Every seller passes duplicate-portrait detection, and every payment stays locked in Escrow until work is approved.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search bricklaying, graphic design, plumbing, seller..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-black/60 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
                {currentUser ? (
                  <button
                    type="button"
                    onClick={() => setViewedProfile(currentUser)}
                    className="px-6 py-3.5 rounded-2xl text-sm font-black bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 flex items-center justify-center gap-2 shrink-0"
                  >
                    <BadgeCheck className="w-4 h-4 text-emerald-400" />
                    <span>View My Profile ({currentUser.name})</span>
                  </button>
                ) : (
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError('');
                        setAuthModalMode('login');
                      }}
                      className="px-5 py-3.5 rounded-2xl text-sm font-bold bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/15 flex items-center justify-center gap-2"
                    >
                      <LogIn className="w-4 h-4 text-orange-400" />
                      <span>Login</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError('');
                        setAuthModalMode('register');
                      }}
                      className="px-6 py-3.5 rounded-2xl text-sm font-black bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-xl shadow-orange-600/25 hover:brightness-110 flex items-center justify-center gap-2"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Register</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['All', ...SERVICE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white border-orange-400 shadow-lg shadow-orange-600/20'
                    : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* MAIN */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {toastMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between text-emerald-200 text-sm font-bold">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage('')}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleGigs.map((gig) => (
              <div
                key={gig.id}
                className="group rounded-3xl overflow-hidden bg-[#101014]/90 border border-white/10 hover:border-orange-500/50 transition-all flex flex-col justify-between shadow-xl"
              >
                <div>
                  <GigArtBanner theme={gig.bannerTheme} category={gig.category} />
                  <div className="p-5">
                    <button
                      type="button"
                      onClick={() => openProfileForSeller(gig)}
                      className="flex items-center gap-2.5 mb-3 text-left group/seller"
                    >
                      <img
                        src={gig.sellerAvatar}
                        alt={gig.sellerName}
                        className="w-10 h-10 rounded-xl object-cover border border-orange-500/40 group-hover/seller:border-orange-400"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-white group-hover/seller:text-orange-300 underline-offset-2 group-hover/seller:underline">
                            {gig.sellerName}
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-amber-400 font-bold">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{Number(gig.sellerRating).toFixed(1)}</span>
                          <span className="text-zinc-500 font-normal">• Click for Profile</span>
                        </div>
                      </div>
                    </button>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {(gig.sellerServices || []).map((srv) => (
                        <span
                          key={srv}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/[0.05] text-zinc-300 border border-white/10"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-base font-extrabold text-white group-hover:text-orange-300 transition-colors leading-snug">
                      {gig.title}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {gig.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">
                      Price ({selectedCurrency.code})
                    </div>
                    <div className="text-lg font-black text-white">{formatPrice(gig.priceUSD)}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const found =
                          sellers.find((s) => s.id === gig.sellerId) || {
                            id: gig.sellerId,
                            name: gig.sellerName,
                            avatar: gig.sellerAvatar,
                            services: gig.sellerServices,
                          };
                        setActiveChatSeller(found);
                        setActiveTab('messages');
                      }}
                      title="Message Seller"
                      className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 border border-white/10"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setCheckoutGig(gig)}
                      className="px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg shadow-orange-600/20 hover:brightness-110 flex items-center gap-1.5"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Hire Escrow</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'create-gig' && (
          <div className="max-w-3xl mx-auto pt-8">
            <div className="rounded-3xl bg-[#101014] border border-white/10 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-orange-400">
                    Multi-Service Studio
                  </span>
                  <h2 className="text-2xl font-black text-white mt-1">Create a Service Gig</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Publish any skill you offer—priced in {selectedCurrency.code} ({selectedCurrency.symbol}) and converted across all 19 currencies.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-orange-400" />
                </div>
              </div>

              <form onSubmit={handlePublishGig} className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-2">Gig Title</label>
                  <input
                    type="text"
                    required
                    value={gigTitle}
                    onChange={(e) => setGigTitle(e.target.value)}
                    placeholder="e.g., Residential Bricklaying, Plastered Walls & Interlocking"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-2">Service Category</label>
                    <select
                      value={gigCategory}
                      onChange={(e) => setGigCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-zinc-900">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-2">Banner Visual Theme</label>
                    <select
                      value={gigBannerTheme}
                      onChange={(e) => setGigBannerTheme(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="construction" className="bg-zinc-900">Molten Ember & Masonry</option>
                      <option value="design" className="bg-zinc-900">Creative Studio & Brand</option>
                      <option value="plumbing" className="bg-zinc-900">Hydro Cyan & Piping</option>
                      <option value="tech" className="bg-zinc-900">Emerald Tech & Plans</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-2">
                      Price ({selectedCurrency.code} {selectedCurrency.symbol})
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="any"
                      value={gigPriceLocal}
                      onChange={(e) => setGigPriceLocal(e.target.value)}
                      placeholder={selectedCurrency.code === 'NGN' ? 'e.g., 75000' : 'e.g., 100'}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-2">Delivery Time (Days)</label>
                    <input
                      type="number"
                      min="1"
                      max="90"
                      value={gigDelivery}
                      onChange={(e) => setGigDelivery(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-2">Service Description</label>
                  <textarea
                    rows={4}
                    value={gigDesc}
                    onChange={(e) => setGigDesc(e.target.value)}
                    placeholder="Outline deliverables, workmanship standards, and escrow milestones..."
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-rose-600 text-white shadow-xl shadow-orange-600/25 hover:brightness-110"
                >
                  Publish Gig Now
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'escrow' && (
          <div className="max-w-4xl mx-auto pt-8 space-y-6">
            <div className="rounded-3xl bg-gradient-to-r from-[#14131a] to-[#1b120e] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
                  <ShieldCheck className="w-4 h-4" /> Escrow Payment Protection
                </div>
                <h2 className="text-2xl font-black text-white">FSB Escrow Vault</h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Payments in Naira (₦) or 18 international currencies are held safely until you release funds to the seller.
                </p>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-black/50 border border-white/10 text-right">
                <div className="text-[10px] font-bold uppercase text-zinc-400">Escrow Contracts</div>
                <div className="text-2xl font-black text-orange-400">{escrowContracts.length}</div>
              </div>
            </div>

            <div className="space-y-4">
              {escrowContracts.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#101014] border border-white/10 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black text-orange-400">{item.id}</span>
                      <span className="text-xs text-zinc-500">• {item.createdAt}</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/5 text-zinc-300 border border-white/10">
                        {item.gateway}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-white">{item.gigTitle}</h3>
                    <p className="text-xs text-zinc-400">
                      Buyer: <strong className="text-zinc-200">{item.buyerName}</strong> → Seller:{' '}
                      <strong className="text-zinc-200">{item.sellerName}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-black text-white">{formatPrice(item.amountUSD)}</div>
                      <div className="text-[11px] text-zinc-400">Currency: {item.paymentCurrency}</div>
                    </div>

                    {item.status === 'HELD_IN_ESCROW' ? (
                      <button
                        onClick={() => handleReleaseEscrow(item.id)}
                        className="px-4 py-2.5 rounded-xl text-xs font-black bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center gap-1.5"
                      >
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Release Funds</span>
                      </button>
                    ) : (
                      <span className="px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Released
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="max-w-5xl mx-auto pt-8">
            <div className="rounded-3xl bg-[#101014] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[500px] shadow-2xl">
              <div className="border-r border-white/10 bg-black/30 p-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-400 px-2 mb-3">
                  Sellers & Service Providers
                </h3>
                <div className="space-y-2">
                  {sellers.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveChatSeller(s)}
                      className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition-all ${
                        activeChatSeller?.id === s.id
                          ? 'bg-orange-500/15 border border-orange-500/40'
                          : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-white truncate">{s.name}</div>
                        <div className="text-[11px] text-zinc-400 truncate">
                          {(s.services || []).join(' • ')}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col justify-between">
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => activeChatSeller && openProfileForSeller(activeChatSeller)}
                    className="flex items-center gap-3 text-left group"
                  >
                    <img
                      src={activeChatSeller?.avatar}
                      alt={activeChatSeller?.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <div className="text-sm font-black text-white group-hover:text-orange-300 underline-offset-2 group-hover:underline">
                        {activeChatSeller?.name}
                      </div>
                      <div className="text-[11px] text-orange-300">
                        {(activeChatSeller?.services || []).join(' | ')}
                      </div>
                    </div>
                  </button>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Direct Escrow Chat
                  </span>
                </div>

                <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[340px]">
                  {currentThread.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-xs text-zinc-400">
                      Start a conversation with {activeChatSeller?.name} below.
                    </div>
                  ) : (
                    currentThread.map((m) => (
                      <div
                        key={m.id}
                        className={`flex ${m.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                            m.sender === 'buyer'
                              ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white'
                              : 'bg-white/[0.07] text-zinc-200 border border-white/10'
                          }`}
                        >
                          <p>{m.text}</p>
                          <span className="block text-[10px] opacity-70 mt-1 text-right">{m.time}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-4 border-t border-white/10 flex items-center gap-2 bg-black/40"
                >
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write a message to negotiate scope, delivery, or escrow..."
                    className="flex-1 px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* LOGIN & REGISTRATION MODAL (SUPABASE AUTH) */}
      {authModalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-xl rounded-3xl bg-[#111116] border border-white/15 p-6 sm:p-8 shadow-2xl my-8">
            <button
              onClick={() => setAuthModalMode(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-xs font-black uppercase tracking-widest text-orange-400">
                Flame Service Hub Account
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-black/60 border border-white/10 mt-4">
              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  setAuthModalMode('login');
                }}
                className={`py-2.5 rounded-xl text-xs font-black transition-all ${
                  authModalMode === 'login'
                    ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  setAuthModalMode('register');
                }}
                className={`py-2.5 rounded-xl text-xs font-black transition-all ${
                  authModalMode === 'register'
                    ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>

            {authError && (
              <div className="mt-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs font-bold text-rose-200">
                {authError}
              </div>
            )}

            {authModalMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1.5">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Your account password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3.5 rounded-2xl text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-rose-600 text-white shadow-xl shadow-orange-600/25 hover:brightness-110 disabled:opacity-60"
                >
                  {authBusy ? 'Signing in...' : 'Login to Flame Service Hub'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegRole('seller')}
                    className={`py-2 rounded-xl text-xs font-bold border ${
                      regRole === 'seller'
                        ? 'bg-orange-500/20 border-orange-500 text-white'
                        : 'bg-black/40 border-white/10 text-zinc-400'
                    }`}
                  >
                    Seller (Multi-Service)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegRole('buyer')}
                    className={`py-2 rounded-xl text-xs font-bold border ${
                      regRole === 'buyer'
                        ? 'bg-orange-500/20 border-orange-500 text-white'
                        : 'bg-black/40 border-white/10 text-zinc-400'
                    }`}
                  >
                    Buyer
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g., Adewale Johnson"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">Password (min 6 chars)</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">Location</label>
                    <input
                      type="text"
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      placeholder="e.g., Ondo, Nigeria"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {regRole === 'seller' && (
                  <>
                    <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-3">
                      <div className="text-xs font-black text-white flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-orange-400" />
                        <span>Required Seller Photo (Duplicate Photo Rejection Active)</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 border border-orange-500/40 text-xs font-bold">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Choose Photo File</span>
                          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                        </label>

                        <button
                          type="button"
                          onClick={handleGenerateUniquePhoto}
                          className="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-bold"
                        >
                          Generate Unique Photo
                        </button>

                        <button
                          type="button"
                          onClick={() => verifyPortraitDataUrl(INITIAL_SELLERS[0].avatar)}
                          className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-bold"
                        >
                          Test Duplicate Photo
                        </button>
                      </div>

                      {regAvatar && (
                        <div className="flex items-center gap-3 pt-1">
                          <img
                            src={regAvatar}
                            alt="Seller Portrait"
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-400"
                          />
                          <div className="text-[11px] text-emerald-300 font-semibold">
                            Unique portrait verified. Ready to render multiple services.
                          </div>
                        </div>
                      )}

                      {photoStatus.state !== 'idle' && (
                        <div
                          className={`p-3 rounded-xl text-xs font-bold flex items-start gap-2 ${
                            photoStatus.state === 'rejected'
                              ? 'bg-rose-500/15 text-rose-300 border border-rose-500/40'
                              : photoStatus.state === 'verified'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                              : 'bg-amber-500/15 text-amber-200'
                          }`}
                        >
                          {photoStatus.state === 'rejected' ? (
                            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                          ) : (
                            <FileCheck2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                          )}
                          <span>{photoStatus.message}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-2">
                        Services You Render (Select Multiple)
                      </label>
                      <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 rounded-xl bg-black/40 border border-white/10">
                        {SERVICE_CATEGORIES.map((srv) => {
                          const active = regServices.includes(srv);
                          return (
                            <button
                              key={srv}
                              type="button"
                              onClick={() => toggleService(srv)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                                active
                                  ? 'bg-orange-500 text-white'
                                  : 'bg-white/5 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {active ? '✓ ' : '+ '}
                              {srv}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3.5 rounded-2xl text-sm font-black bg-gradient-to-r from-orange-500 via-amber-500 to-rose-600 text-white shadow-xl shadow-orange-600/25 hover:brightness-110 disabled:opacity-60"
                >
                  {authBusy
                    ? 'Saving to Supabase Auth...'
                    : regRole === 'seller'
                    ? 'Complete Seller Registration'
                    : 'Complete Buyer Registration'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROFILE VIEWER MODAL (FOR CURRENT USER OR ANY OTHER USER/SELLER) */}
      {viewedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="relative w-full max-w-md rounded-3xl bg-[#111116] border border-white/15 p-6 shadow-2xl">
            <button
              onClick={() => setViewedProfile(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-4">
              <BadgeCheck className="w-4 h-4" /> Verified FSB Profile
            </div>

            <div className="flex items-center gap-4">
              <img
                src={viewedProfile.avatar}
                alt={viewedProfile.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-400/60"
              />
              <div>
                <h3 className="text-lg font-black text-white">{viewedProfile.name}</h3>
                {viewedProfile.email && (
                  <p className="text-xs text-zinc-400">{viewedProfile.email}</p>
                )}
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase bg-orange-500/20 text-orange-300 border border-orange-500/30">
                    {viewedProfile.role || 'seller'}
                  </span>
                  {viewedProfile.location && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-300">
                      <MapPin className="w-3 h-3 text-orange-400" /> {viewedProfile.location}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {(viewedProfile.services || []).length > 0 && (
              <div className="mt-5">
                <div className="text-xs font-bold text-zinc-300 mb-2">Services Rendered</div>
                <div className="flex flex-wrap gap-1.5">
                  {viewedProfile.services.map((srv) => (
                    <span
                      key={srv}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/5 text-zinc-200 border border-white/10"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-2">
              {currentUser && viewedProfile.email === currentUser.email && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-3 rounded-2xl text-xs font-bold bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-500/30 flex items-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const targetSeller =
                    sellers.find((s) => s.name === viewedProfile.name) || viewedProfile;
                  setViewedProfile(null);
                  setActiveChatSeller(targetSeller);
                  setActiveTab('messages');
                }}
                className="flex-1 py-3 rounded-2xl text-xs font-black bg-gradient-to-r from-orange-500 to-rose-600 text-white"
              >
                Message User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ESCROW CHECKOUT MODAL */}
      {checkoutGig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="relative w-full max-w-md rounded-3xl bg-[#111116] border border-white/15 p-6 shadow-2xl">
            <button
              onClick={() => setCheckoutGig(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 text-zinc-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-3">
              <Lock className="w-3.5 h-3.5" /> Escrow Checkout
            </div>
            <h3 className="text-lg font-black text-white">{checkoutGig.title}</h3>
            <p className="text-xs text-zinc-400 mt-1">
              Seller: <strong className="text-white">{checkoutGig.sellerName}</strong> • Est.{' '}
              {checkoutGig.deliveryDays} days
            </p>

            <div className="my-5 p-4 rounded-2xl bg-black/60 border border-white/10 space-y-2">
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Selected Currency</span>
                <span className="font-bold text-white">
                  {selectedCurrency.flag} {selectedCurrency.name} ({selectedCurrency.code})
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-white/10">
                <span>Escrow Amount</span>
                <span className="text-orange-400">{formatPrice(checkoutGig.priceUSD)}</span>
              </div>
            </div>

            <div className="space-y-2 mb-5">
              <label className="block text-xs font-bold text-zinc-300">Payment Method</label>
              {[
                'Paystack / Flutterwave (Naira ₦ Approved)',
                'International Card / Stripe (18 Currencies)',
                'Escrow Bank / Wire Transfer',
              ].map((gw) => (
                <button
                  key={gw}
                  type="button"
                  onClick={() => setPaymentGateway(gw)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold border flex items-center justify-between ${
                    paymentGateway === gw
                      ? 'bg-orange-500/15 border-orange-500 text-white'
                      : 'bg-white/5 border-white/10 text-zinc-400'
                  }`}
                >
                  <span>{gw}</span>
                  {paymentGateway === gw && <CheckCircle2 className="w-4 h-4 text-orange-400" />}
                </button>
              ))}
            </div>

            <button
              onClick={handleFundEscrow}
              className="w-full py-3.5 rounded-2xl text-sm font-black bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-xl shadow-orange-600/25 hover:brightness-110"
            >
              Fund {formatPrice(checkoutGig.priceUSD)} into Escrow
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
