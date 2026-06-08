//src/config/schoolConfig.js

// ─── School Identity ───────────────────────────────────────────────
// This SCHOOL_ID tells the client which school's data to fetch from API.
// In a multi-tenant setup this can come from subdomain or env variable.
export const SCHOOL_ID = import.meta.env.VITE_SCHOOL_ID || 'SCH-001';

// ─── Static Config (Navbar, Brand) ────────────────────────────────
// These remain static — only Home page pulls from backend
const schoolConfig = {
  brand: {
    name: "Sanskar Valley International School",
    logo: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=300&auto=format&fit=crop",
    tagline: "Learn • Grow • Lead",
  },

  navItems: [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Academics", path: "/academics" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact Us", path: "/contact" },
    { label: "Parent Login", path: "/parent-login", type: "outline" },
    { label: "Staff Login", path: "/staff-login", type: "primary" },
  ],
};

export default schoolConfig;
