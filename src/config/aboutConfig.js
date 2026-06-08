// src/config/aboutConfig.js

const aboutConfig = {
  enabled: true,
  
  hero: {
    badge: "30+ Years of Excellence",
    image: "https://www.bhatnagarinternationalschool.in/images/home-hero-N1.jpg",
    title: "Sanskar Valley International School",
    subtitle: "Nurturing Excellence, Inspiring Leaders Since 1985",
    description: "We are committed to providing quality education that fosters intellectual curiosity, creativity, and character development. Our state-of-the-art campus, experienced faculty, and innovative teaching methodologies ensure that every student reaches their full potential.",
    buttonText: "Join Our Family",
    buttonLink: "/contact",
  },
  
  statistics: {
    enabled: true,
    items: [
      { id: 1, icon: "FaUsers", value: "5000", label: "Students Enrolled", color: "from-blue-500 to-cyan-500" },
      { id: 2, icon: "FaChalkboardTeacher", value: "250", label: "Expert Faculty", color: "from-purple-500 to-pink-500" },
      { id: 3, icon: "FaTrophy", value: "350", label: "Awards Won", color: "from-amber-500 to-orange-500" },
      { id: 4, icon: "FaBuilding", value: "15", label: "Acres Campus", color: "from-green-500 to-emerald-500" },
    ],
  },
  
  visionMission: {
    enabled: true,
    items: [
      {
        id: 1,
        type: "vision",
        icon: "FaEye",
        title: "Our Vision",
        description: "To be a global leader in education, nurturing innovative thinkers and compassionate leaders who will shape a better tomorrow.",
        points: [
          "Global recognition in education",
          "Innovation-driven learning",
          "Holistic student development",
        ],
      },
      {
        id: 2,
        type: "mission",
        icon: "TbTargetArrow",
        title: "Our Mission",
        description: "To provide an inspiring learning environment that encourages curiosity, creativity, and critical thinking while fostering moral values and social responsibility.",
        points: [
          "Quality education for all",
          "Character development",
          "Community engagement",
        ],
      },
      {
        id: 3,
        type: "values",
        icon: "FaHeart",
        title: "Core Values",
        description: "Excellence, Integrity, Respect, Innovation, and Compassion form the foundation of our educational philosophy.",
        points: [
          "Excellence in everything",
          "Integrity and honesty",
          "Respect for all",
          "Innovative mindset",
          "Compassionate action",
        ],
      },
    ],
  },
  
  messages: {
    enabled: true,
    principal: {
      name: "Dr. Anjali Sharma",
      designation: "Principal",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      message: "Education is not just about academic excellence; it's about nurturing complete human beings who are ready to face life's challenges with confidence and compassion. At Sanskar Valley International School, we create an environment where every child can discover their unique potential and grow into responsible global citizens.",
      experience: 25,
    },
    manager: {
      name: "Mr. Rajesh Mehta",
      designation: "Managing Director",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      message: "Our commitment is to provide world-class education that combines traditional values with modern teaching methodologies. We believe in creating a learning ecosystem where students not only excel academically but also develop essential life skills. Our infrastructure, faculty, and curriculum are designed to bring out the best in every child.",
      experience: 30,
    },
  },
  
  infrastructure: {
    enabled: true,
    items: [
      {
        id: 1,
        icon: "FaBuilding",
        title: "Smart Classrooms",
        description: "Technology-enabled interactive classrooms with digital boards and audio-visual aids.",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
        color: "from-blue-500 to-cyan-500",
        features: ["Digital Boards", "Projectors", "Audio Systems", "Comfortable Seating"],
      },
      {
        id: 2,
        icon: "FaFlask",
        title: "Science Laboratories",
        description: "Well-equipped Physics, Chemistry, and Biology labs for hands-on learning.",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600",
        color: "from-purple-500 to-pink-500",
        features: ["Modern Equipment", "Safety Measures", "Expert Lab Assistants", "Research Space"],
      },
      {
        id: 3,
        icon: "FaLaptopCode",
        title: "Computer Lab",
        description: "State-of-the-art computer lab with latest systems and high-speed internet.",
        image: "https://images.unsplash.com/photo-1496171367470-9ed9a1ea6b6f?w=600",
        color: "from-green-500 to-emerald-500",
        features: ["Latest Computers", "High-Speed WiFi", "Coding Software", "Technical Support"],
      },
      {
        id: 4,
        icon: "FaBookOpen",
        title: "Central Library",
        description: "Vast collection of books, journals, and digital resources for research.",
        image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600",
        color: "from-amber-500 to-orange-500",
        features: ["20,000+ Books", "E-Library", "Reading Zones", "Quiet Study Areas"],
      },
      {
        id: 5,
        icon: "FaUsers",
        title: "Sports Complex",
        description: "Indoor and outdoor sports facilities with professional coaching.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
        color: "from-red-500 to-rose-500",
        features: ["Basketball Court", "Swimming Pool", "Cricket Ground", "Gymnasium"],
      },
      {
        id: 6,
        icon: "FaPaintBrush",
        title: "Art & Music Room",
        description: "Creative spaces for artistic expression and musical training.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
        color: "from-indigo-500 to-purple-500",
        features: ["Music Instruments", "Art Supplies", "Dance Studio", "Exhibition Space"],
      },
      {
        id: 7,
        icon: "FaUtensils",
        title: "Cafeteria",
        description: "Hygienic and nutritious meals prepared in modern kitchen facilities.",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
        color: "from-orange-500 to-red-500",
        features: ["Nutritious Meals", "Hygienic Kitchen", "Spacious Dining", "Variety Menu"],
      },
      {
        id: 8,
        icon: "FaBus",
        title: "Transportation",
        description: "Safe and comfortable transport facility with GPS tracking.",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600",
        color: "from-cyan-500 to-blue-500",
        features: ["GPS Tracking", "Trained Drivers", "Safe Buses", "Multiple Routes"],
      },
      {
        id: 9,
        icon: "FaShieldAlt",
        title: "Security Systems",
        description: "24/7 CCTV surveillance and security personnel for complete safety.",
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600",
        color: "from-slate-500 to-gray-500",
        features: ["CCTV Cameras", "Security Guards", "Visitor Management", "Emergency Systems"],
      },
    ],
  },
  
  achievements: {
    enabled: true,
    items: [
      { id: 1, icon: "FaTrophy", title: "Best School Award", description: "National Education Excellence Award 2023", color: "from-amber-500 to-orange-500" },
      { id: 2, icon: "FaMedal", title: "100% Results", description: "CBSE Board Results 2023-24", color: "from-green-500 to-emerald-500" },
      { id: 3, icon: "FaAward", title: "Green Campus", description: "Eco-Friendly School Certification", color: "from-teal-500 to-green-500" },
      { id: 4, icon: "FaUsers", title: "Best Faculty", description: "Outstanding Teacher Awards", color: "from-purple-500 to-pink-500" },
      { id: 5, icon: "FaRobot", title: "Robotics Champion", description: "National Robotics Competition Winner", color: "from-blue-500 to-cyan-500" },
      { id: 6, icon: "FaGlobe", title: "International Exchange", description: "Global School Partnership Program", color: "from-indigo-500 to-blue-500" },
    ],
  },
  
  whyChooseUs: {
    enabled: true,
    items: [
      { id: 1, icon: "HiOutlineAcademicCap", title: "Academic Excellence", description: "Proven track record of outstanding board results and competitive exam success.", color: "from-blue-500 to-cyan-500" },
      { id: 2, icon: "FaChalkboardTeacher", title: "Expert Faculty", description: "Highly qualified teachers with years of experience and specialized training.", color: "from-purple-500 to-pink-500" },
      { id: 3, icon: "FaBuilding", title: "Modern Infrastructure", description: "World-class facilities including smart classes, labs, and sports complex.", color: "from-green-500 to-emerald-500" },
      { id: 4, icon: "FaHeart", title: "Holistic Development", description: "Focus on academics, sports, arts, and life skills for complete personality growth.", color: "from-red-500 to-rose-500" },
      { id: 5, icon: "FaMusic", title: "Co-Curricular Activities", description: "Wide range of clubs, competitions, and events for talent nurturing.", color: "from-amber-500 to-orange-500" },
      { id: 6, icon: "FaTree", title: "Safe Environment", description: "Secure campus with 24/7 surveillance and caring staff.", color: "from-teal-500 to-green-500" },
    ],
  },
  
  cta: {
    enabled: true,
    title: "Ready to Begin Your Child's Journey?",
    subtitle: "Join our community of learners and give your child the gift of quality education.",
    buttonText: "Schedule a Campus Tour",
    buttonLink: "/contact",
    backgroundImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200",
  },
};

export default aboutConfig;