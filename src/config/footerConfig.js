// src/config/footerConfig.js

const footerConfig = {
  brand: {
    name: "Sanskar Valley International School",
    logo: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=300&auto=format&fit=crop",
    tagline: "Learn • Grow • Lead",
    description: "Nurturing young minds with excellence since 1985. Empowering students with quality education and values.",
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

  socialMedia: {
    youtube: {
      name: "YouTube",
      url: "https://youtube.com/sanskarvalley",
      icon: "FaYoutube",
      color: "#FF0000",
    },
    instagram: {
      name: "Instagram",
      url: "https://instagram.com/sanskarvalley",
      icon: "FaInstagram",
      color: "#E4405F",
    },
    facebook: {
      name: "Facebook",
      url: "https://facebook.com/sanskarvalley",
      icon: "FaFacebook",
      color: "#1877F2",
    },
    linkedin: {
      name: "LinkedIn",
      url: "https://linkedin.com/school/sanskarvalley",
      icon: "FaLinkedin",
      color: "#0A66C2",
    },
    twitter: {
      name: "Twitter",
      url: "https://twitter.com/sanskarvalley",
      icon: "FaTwitter",
      color: "#1DA1F2",
    },
  },

  address: {
    place: "3JGF+C3J, Tilakward Rd, Waidhan, Madhya Pradesh 486886",
    mobile: "+91 98765 43210",
    mobile2: "+91 98765 43211",
    email: "info@sanskarvalley.com",
    email2: "admissions@sanskarvalley.com",
    timings: "Mon - Fri: 8:00 AM - 4:00 PM",
  },

  touch: {
    title: "Get in Touch",
    subtitle: "We'd love to hear from you",
    formFields: {
      name: {
        label: "Your Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "you@example.com",
        required: true,
      },
      message: {
        label: "Message",
        placeholder: "Write your message here...",
        required: true,
        rows: 4,
      },
    },
    buttonText: "Send Message",
    successMessage: "Thank you! We'll get back to you soon.",
  },

  quickLinks: [
    { label: "About Us", path: "/about" },
    { label: "Academics", path: "/academics" },
    { label: "Admissions", path: "/admissions" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
    { label: "Career", path: "/career" },
    { label: "Blog", path: "/blog" },
    { label: "FAQ", path: "/faq" },
  ],

  resources: [
    { label: "Parent Portal", path: "/parent-portal" },
    { label: "Student Portal", path: "/student-portal" },
    { label: "Fee Payment", path: "/fee-payment" },
    { label: "Results", path: "/results" },
    { label: "Calendar", path: "/calendar" },
    { label: "Library", path: "/library" },
    { label: "Transport", path: "/transport" },
    { label: "Hostel", path: "/hostel" },
  ],

  footerBottom: {
    copyrightText: "All rights reserved.",
    showPrivacyPolicy: true,
    showTerms: true,
    showSitemap: true,
    privacyPolicyPath: "/privacy-policy",
    termsPath: "/terms",
    sitemapPath: "/sitemap",
  },
};

export default footerConfig;