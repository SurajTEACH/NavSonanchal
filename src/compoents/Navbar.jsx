import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  Eye,
  EyeOff,
  User,
  Lock,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

const defaultBrand = {
  name: "School Name",
  logo: "https://via.placeholder.com/100",
  tagline: "Your School Tagline",
};

const defaultNavItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Academics", path: "/academics" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
  { label: "Parent Login", path: "/parent-login", type: "outline" },
  { label: "Staff Login", path: "/staff-login", type: "primary" },
];

const LoginModal = ({ type, onClose }) => {
  const isStudent = type === "student";
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    password: "",
  });

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const modalContent = isStudent
    ? {
        title: "Parents / Students Login",
        subtitle: "Access student records, performance, attendance and school updates.",
        idLabel: "Student ID",
        idPlaceholder: "Enter your student ID",
        icon: <GraduationCap size={22} />,
        buttonText: "Login to Portal",
        theme:
          "from-cyan-500 via-sky-500 to-blue-600",
      }
    : {
        title: "Staff Login",
        subtitle: "Secure access for teachers and staff management dashboard.",
        idLabel: "Staff ID",
        idPlaceholder: "Enter your staff ID",
        icon: <ShieldCheck size={22} />,
        buttonText: "Login to Staff Panel",
        theme:
          "from-fuchsia-500 via-violet-500 to-indigo-600",
      };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${type} login data`, formData);
    // Yahan API / auth integration laga sakte ho
  };

  return (
    <AnimatePresence>
      <motion.div
        key="login-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          key="login-modal"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.96 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.08] shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
        >
          {/* Decorative glow */}
          <div
            className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-r ${modalContent.theme} opacity-20 blur-3xl`}
          />

          {/* Top bar */}
          <div className="relative flex items-start justify-between gap-4 border-b border-white/10 px-6 pb-4 pt-6">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r ${modalContent.theme} text-white shadow-lg`}
              >
                {modalContent.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {modalContent.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {modalContent.subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-white/15"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative px-6 pb-6 pt-5">
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  {modalContent.idLabel}
                </label>
                <div className="group flex items-center rounded-2xl border border-white/10 bg-white/5 px-4 transition focus-within:border-cyan-300/40 focus-within:bg-white/10">
                  <User
                    size={18}
                    className="mr-3 text-slate-400 group-focus-within:text-cyan-300"
                  />
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    placeholder={modalContent.idPlaceholder}
                    className="w-full bg-transparent py-3.5 text-sm text-white placeholder:text-slate-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Password
                </label>
                <div className="group flex items-center rounded-2xl border border-white/10 bg-white/5 px-4 transition focus-within:border-cyan-300/40 focus-within:bg-white/10">
                  <Lock
                    size={18}
                    className="mr-3 text-slate-400 group-focus-within:text-cyan-300"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full bg-transparent py-3.5 text-sm text-white placeholder:text-slate-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="ml-3 text-slate-400 transition hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r ${modalContent.theme} px-5 py-3.5 text-sm font-semibold text-white shadow-lg`}
              >
                {modalContent.buttonText}
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Navbar = ({
  brand = defaultBrand,
  navItems = defaultNavItems,
  overlay = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // "student" | "staff" | null

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      isOpen || activeModal ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, activeModal]);

  const menuItems = useMemo(
    () => (navItems || []).filter((item) => !item.type),
    [navItems]
  );

  const authItems = useMemo(
    () => (navItems || []).filter((item) => item.type),
    [navItems]
  );

  const handleAuthClick = (item) => {
    if (item.type === "outline") {
      setActiveModal("student");
    } else if (item.type === "primary") {
      setActiveModal("staff");
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed left-0 top-0 z-50 w-full"
      >
        <div
          className={`rounded-b-2xl border transition-all duration-300 ${
            isScrolled
              ? "border-slate-700/60 bg-slate-950/85 shadow-[0_8px_35px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
              : "border-slate-300/20 bg-slate-900/80 shadow-[0_8px_35px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <NavLink to="/" className="flex min-w-0 items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="h-12 w-12 overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-lg"
              >
                <img
                  src={brand?.logo || defaultBrand.logo}
                  alt={brand?.name || defaultBrand.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <div className="min-w-0">
                <h1 className="truncate text-base font-bold tracking-wide text-white md:text-lg">
                  {brand?.name || defaultBrand.name}
                </h1>
                <p className="truncate text-xs text-slate-300 md:text-sm">
                  {brand?.tagline || defaultBrand.tagline}
                </p>
              </div>
            </NavLink>

            <nav className="hidden items-center gap-2 lg:flex">
              {menuItems.map((item) => (
                <NavLink key={item.path} to={item.path}>
                  {({ isActive }) => (
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeDesktopTab"
                          className="absolute inset-0 rounded-full border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </motion.div>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              {authItems.map((item) => (
                <motion.button
                  key={item.path}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAuthClick(item)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    item.type === "primary"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                      : "border border-white/20 bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-md lg:hidden"
            >
              <Menu size={22} />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
              className="fixed left-0 top-0 z-50 h-full w-[88%] max-w-sm overflow-y-auto border-r border-white/15 bg-slate-950/95 p-5 backdrop-blur-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-2xl border border-white/15 bg-white/10">
                    <img
                      src={brand?.logo || defaultBrand.logo}
                      alt={brand?.name || defaultBrand.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold text-white">
                      {brand?.name || defaultBrand.name}
                    </h2>
                    <p className="truncate text-xs text-slate-400">
                      {brand?.tagline || defaultBrand.tagline}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3">
                {menuItems.map((item, index) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                  >
                    {({ isActive }) => (
                      <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ x: 5 }}
                        className={`group relative flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 ${
                          isActive
                            ? "border-cyan-300/20 bg-white/10 text-white"
                            : "border-white/10 bg-white/[0.03] text-slate-300"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeMobileTab"
                            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10"
                          />
                        )}

                        <span className="relative z-10 font-medium">
                          {item.label}
                        </span>

                        <ChevronRight
                          size={18}
                          className="relative z-10 text-white/50 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </motion.div>
                    )}
                  </NavLink>
                ))}

                {authItems.map((item, index) => (
                  <motion.button
                    key={item.path}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (menuItems.length + index) * 0.05 }}
                    whileHover={{ x: 5 }}
                    onClick={() => {
                      setIsOpen(false);
                      handleAuthClick(item);
                    }}
                    className={`group relative flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                      item.type === "primary"
                        ? "border-cyan-400/20 bg-gradient-to-r from-cyan-500/15 to-blue-600/20 text-white"
                        : "border-white/15 bg-white/5 text-white"
                    }`}
                  >
                    <span className="relative z-10 font-medium">
                      {item.label}
                    </span>

                    <ChevronRight
                      size={18}
                      className="relative z-10 text-white/60 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal && (
          <LoginModal
            type={activeModal}
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>

      {!overlay && <div className="h-24 md:h-28" />}
    </>
  );
};

export default Navbar;
