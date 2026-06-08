// src/config/contactConfig.js

const contactConfig = {
  enabled: true,
  
  // Hero Section
  hero: {
    title: "Get in Touch",
    subtitle: "We'd Love to Hear From You",
    description: "Have questions about admissions, academics, or anything else? Our team is here to help. Reach out to us through any of the following channels.",
    badge: "Contact Us",
    buttonText: "Schedule a Visit",
    buttonLink: "/visit",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920",
  },

  // Contact Information
  contactInfo: {
    title: "Contact Information",
    subtitle: "Connect With Us",
    description: "Visit us at our campus or reach out through phone, email, or social media.",
    items: [
      {
        id: 1,
        type: "address",
        title: "Visit Us",
        icon: "FaMapMarkerAlt",
        details: [
          "Sanskar Valley International School",
          "BABAN CHAURAHA, Waidhan ",
          "3JGF+C3J, Tilakward Rd, Waidhan, Madhya Pradesh 486886",
          "India"
        ],
        color: "from-blue-500 to-cyan-500",
        mapLink: "https://maps.google.com/?q=Sanskar+Valley+International+School+Waidhan",
      },
      {
        id: 2,
        type: "phone",
        title: "Call Us",
        icon: "FaPhoneAlt",
        details: [
          "Admissions Office: +91 712 123 4567",
          "Principal's Office: +91 712 123 4568",
          "Administration: +91 712 123 4569",
          "Fax: +91 712 123 4570"
        ],
        color: "from-green-500 to-emerald-500",
      },
      {
        id: 3,
        type: "email",
        title: "Email Us",
        icon: "FaEnvelope",
        details: [
          "info@sanskarvalley.com",
          "admissions@sanskarvalley.com",
          "principal@sanskarvalley.com",
          "support@sanskarvalley.com"
        ],
        color: "from-purple-500 to-pink-500",
      },
      {
        id: 4,
        type: "hours",
        title: "Office Hours",
        icon: "FaRegClock",
        details: [
          "Monday - Friday: 8:00 AM - 4:00 PM",
          "Saturday: 9:00 AM - 1:00 PM",
          "Sunday: Closed",
          "Admissions Helpline: 24/7"
        ],
        color: "from-orange-500 to-red-500",
      },
    ],
  },

  // Social Media Links
  socialMedia: {
    title: "Follow Us",
    subtitle: "Stay Connected",
    description: "Join our community on social media for updates, events, and news.",
    links: [
      {
        id: 1,
        platform: "Facebook",
        icon: "FaFacebook",
        url: "https://facebook.com/sanskarvalley",
        color: "from-blue-600 to-blue-700",
        followers: "15K+",
      },
      {
        id: 2,
        platform: "Instagram",
        icon: "FaInstagram",
        url: "https://instagram.com/sanskarvalley",
        color: "from-pink-500 to-purple-500",
        followers: "12K+",
      },
      {
        id: 3,
        platform: "Twitter",
        icon: "FaTwitter",
        url: "https://twitter.com/sanskarvalley",
        color: "from-sky-500 to-blue-500",
        followers: "8K+",
      },
      {
        id: 4,
        platform: "LinkedIn",
        icon: "FaLinkedin",
        url: "https://linkedin.com/company/sanskarvalley",
        color: "from-blue-700 to-blue-800",
        followers: "5K+",
      },
      {
        id: 5,
        platform: "YouTube",
        icon: "FaYoutube",
        url: "https://youtube.com/sanskarvalley",
        color: "from-red-600 to-red-700",
        followers: "10K+",
      },
    ],
  },

  // Contact Form Configuration
  contactForm: {
    title: "Send Us a Message",
    subtitle: "We'll Get Back to You Soon",
    description: "Fill out the form below and our team will respond within 24 hours.",
    fields: [
      {
        id: "fullName",
        name: "fullName",
        label: "Full Name",
        type: "text",
        placeholder: "Enter your full name",
        required: true,
        icon: "FaUser",
      },
      {
        id: "email",
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "you@example.com",
        required: true,
        icon: "FaEnvelope",
      },
      {
        id: "phone",
        name: "phone",
        label: "Phone Number",
        type: "tel",
        placeholder: "+91 XXXXX XXXXX",
        required: true,
        icon: "FaPhoneAlt",
      },
      {
        id: "subject",
        name: "subject",
        label: "Subject",
        type: "select",
        placeholder: "Select a subject",
        required: true,
        icon: "FaTag",
        options: [
          { value: "admissions", label: "Admissions Inquiry" },
          { value: "academic", label: "Academic Information" },
          { value: "fees", label: "Fee Structure" },
          { value: "complaint", label: "Complaint/Suggestion" },
          { value: "other", label: "Other" },
        ],
      },
      {
        id: "message",
        name: "message",
        label: "Message",
        type: "textarea",
        placeholder: "Write your message here...",
        required: true,
        icon: "FaComment",
        rows: 5,
      },
      {
        id: "preferredContact",
        name: "preferredContact",
        label: "Preferred Contact Method",
        type: "radio",
        required: true,
        options: [
          { value: "email", label: "Email" },
          { value: "phone", label: "Phone" },
          { value: "whatsapp", label: "WhatsApp" },
        ],
      },
    ],
    submitButton: {
      text: "Send Message",
      loadingText: "Sending...",
      successMessage: "Thank you! Your message has been sent successfully.",
      errorMessage: "Oops! Something went wrong. Please try again.",
    },
    agreement: "By submitting this form, you agree to our privacy policy and consent to be contacted.",
  },

  // Map Configuration
  map: {
    enabled: true,
    title: "Find Us",
    subtitle: "Visit Our Campus",
    description: "Located in the heart of the city with easy access from all major areas.",
    latitude: 21.1458,
    longitude: 79.0882,
    zoom: 15,
    address: "SANSKAR VALLEY INTERNATIONAL SCHOOL, BABAN CHAURAHA, Waidhan, Madhya Pradesh 486886",
  },

  // FAQ Section
  faq: {
    enabled: true,
    title: "Frequently Asked Questions",
    subtitle: "Quick Answers",
    description: "Find answers to common questions about our school.",
    items: [
      {
        id: 1,
        question: "What are the school timings?",
        answer: "School timings are from 8:00 AM to 2:30 PM for classes 1-12. Pre-primary section runs from 8:30 AM to 12:30 PM.",
      },
      {
        id: 2,
        question: "How can I apply for admission?",
        answer: "You can apply online through our admissions portal or visit the school office to collect the admission form. The admission process typically begins in December.",
      },
      {
        id: 3,
        question: "Is there a transportation facility?",
        answer: "Yes, we provide bus transportation facility for students. The routes cover major areas of the city. Contact the transport office for route details.",
      },
      {
        id: 4,
        question: "What is the fee structure?",
        answer: "The fee structure varies by grade level. Please contact the accounts office or check our fee structure page for detailed information.",
      },
      {
        id: 5,
        question: "Do you have a parent-teacher association?",
        answer: "Yes, we have an active PTA that meets regularly to discuss student progress and school development.",
      },
      {
        id: 6,
        question: "What extracurricular activities are offered?",
        answer: "We offer sports, arts, music, dance, robotics, debate, and various clubs like Eco Club, Literary Club, and Science Club.",
      },
    ],
  },

  // Emergency Contacts
  emergencyContacts: {
    enabled: true,
    title: "Emergency Contacts",
    subtitle: "24/7 Support",
    description: "For urgent matters outside office hours, contact these numbers:",
    contacts: [
      { label: "Security Helpline", number: "+91 712 123 4571", icon: "FaShieldAlt" },
      { label: "Medical Emergency", number: "+91 712 123 4572", icon: "FaAmbulance" },
      { label: "Transport Emergency", number: "+91 712 123 4573", icon: "FaBus" },
      { label: "Principal (Emergency)", number: "+91 98230 12345", icon: "FaChalkboardTeacher" },
    ],
  },

  // CTA Section
  cta: {
    enabled: true,
    title: "Schedule a Campus Visit",
    subtitle: "Experience SANSKAR VALLEY INTERNATIONAL SCHOOL Firsthand",
    description: "Book a guided tour of our campus and see why we're the right choice for your child's future.",
    buttonText: "Book a Visit",
    buttonLink: "/visit",
    backgroundImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920",
  },
};

export default contactConfig;