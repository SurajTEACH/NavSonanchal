// src/components/Footer.jsx
import  { useState } from "react";
import {
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
  FaArrowUp,
} from "react-icons/fa";
import { MdSend } from "react-icons/md";



import footerConfig from "../config/footerConfig";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
      setIsLoading(false);
      setFormData({ name: "", email: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Social media icons mapping
  const getSocialIcon = (iconName) => {
    const icons = {
      FaYoutube: FaYoutube,
      FaInstagram: FaInstagram,
      FaFacebook: FaFacebook,
      FaLinkedin: FaLinkedin,
      FaTwitter: FaTwitter,
    };
    return icons[iconName];
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & Social Media */}
          <div className="lg:col-span-3 space-y-6">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img
                  src={footerConfig.brand.logo}
                  alt={footerConfig.brand.name}
                  className="h-14 w-14 rounded-xl object-cover shadow-2xl ring-2 ring-white/20"
                />
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {footerConfig.brand.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">{footerConfig.brand.tagline}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {footerConfig.brand.description}
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                Follow Us
              </h4>
              <div className="flex space-x-3">
                {Object.entries(footerConfig.socialMedia).map(([key, social]) => {
                  const IconComponent = getSocialIcon(social.icon);
                  return (
                    <a
                      key={key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transform transition-all duration-300 hover:scale-110"
                      aria-label={social.name}
                    >
                      <div
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:shadow-lg transition-all duration-300"
                        style={{ hover: { backgroundColor: social.color } }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = social.color;
                          e.currentTarget.style.transform = "translateY(-3px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
                          e.currentTarget.style.transform = "translateY(0)";
                        }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-lg font-semibold relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
            </h4>
            <ul className="space-y-2">
              {footerConfig.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.path}
                    className="text-gray-400 hover:text-white transition-all duration-200 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-lg font-semibold relative inline-block">
              Resources
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
            </h4>
            <ul className="space-y-2">
              {footerConfig.resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.path}
                    className="text-gray-400 hover:text-white transition-all duration-200 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-200 mr-0 group-hover:mr-2"></span>
                    {resource.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-lg font-semibold relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 group">
                <FaMapMarkerAlt className="w-5 h-5 text-blue-400 mt-0.5 group-hover:text-blue-300 transition-colors" />
                <p className="text-gray-300 text-sm">{footerConfig.address.place}</p>
              </div>
              <div className="flex items-center space-x-3 group">
                <FaPhoneAlt className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <div>
                  <p className="text-gray-300 text-sm">{footerConfig.address.mobile}</p>
                  <p className="text-gray-400 text-xs">{footerConfig.address.mobile2}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 group">
                <FaEnvelope className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <div>
                  <p className="text-gray-300 text-sm">{footerConfig.address.email}</p>
                  <p className="text-gray-400 text-xs">{footerConfig.address.email2}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 group">
                <FaClock className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <p className="text-gray-300 text-sm">{footerConfig.address.timings}</p>
              </div>
            </div>
          </div>

          {/* Column 5: Contact Form */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-lg font-semibold relative inline-block">
              {footerConfig.touch.title}
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
            </h4>
            <p className="text-gray-400 text-sm">{footerConfig.touch.subtitle}</p>

            {isSubmitted ? (
              <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-center space-x-3 animate-fade-in">
                <FaCheckCircle className="w-5 h-5 text-green-400" />
                <p className="text-green-300 text-sm">{footerConfig.touch.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={footerConfig.touch.formFields.name.placeholder}
                    required={footerConfig.touch.formFields.name.required}
                    className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-white placeholder-gray-400 text-sm"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={footerConfig.touch.formFields.email.placeholder}
                    required={footerConfig.touch.formFields.email.required}
                    className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-white placeholder-gray-400 text-sm"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={footerConfig.touch.formFields.message.placeholder}
                    required={footerConfig.touch.formFields.message.required}
                    rows={footerConfig.touch.formFields.message.rows}
                    className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-white placeholder-gray-400 text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] text-sm shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <MdSend className="w-4 h-4" />
                      <span>{footerConfig.touch.buttonText}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-700/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs">
              © {currentYear} {footerConfig.brand.name}. {footerConfig.footerBottom.copyrightText}
            </p>
            <div className="flex space-x-6 text-xs">
              {footerConfig.footerBottom.showPrivacyPolicy && (
                <a
                  href={footerConfig.footerBottom.privacyPolicyPath}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              )}
              {footerConfig.footerBottom.showTerms && (
                <a
                  href={footerConfig.footerBottom.termsPath}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              )}
              {footerConfig.footerBottom.showSitemap && (
                <a
                  href={footerConfig.footerBottom.sitemapPath}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Sitemap
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 z-50 group"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5 text-white group-hover:animate-bounce" />
      </button>
    </footer>
  );
};

export default Footer;