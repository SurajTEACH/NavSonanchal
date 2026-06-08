// src/config/homeConfig.js

const homeConfig = {
  // School Information
  schoolInfo: {
    name: "Sanskar Valley International School",
    logo: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=300&auto=format&fit=crop",
    favicon: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=100&auto=format&fit=crop",
    tagline: "Learn • Grow • Lead",
    description: "Excellence in Education Since 1985",
    email: "info@sanskarvalley.com",
    phone: "+91 98765 43210",
    address: "3JGF+C3J, Tilakward Rd, Waidhan, Madhya Pradesh 486886, India",
  },

  // Hero 
  heroSlider: {
    enabled: true,
    autoplaySpeed: 5000,
    slides: [
      {
        id: 1,
        image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Staples_High_School%2C_Westport%2C_CT.jpg",
        title: "Welcome to Sanskar Valley International School",
        subtitle: "Where Excellence Meets Innovation",
        description: "Providing quality education for over 35 years with state-of-the-art facilities",
        buttonText: "Admissions Open",
        buttonLink: "/admissions",
        buttonColor: "primary",
      }
    ],
  },

  // Statistics Section
  statistics: {
    enabled: true,
    title: "Our Achievements",
    subtitle: "Numbers That Speak Volumes",
    stats: [
      {
        id: 1,
        value: "5000+",
        label: "Students Enrolled",
        icon: "Users",
        color: "from-blue-500 to-cyan-500",
      },
      {
        id: 2,
        value: "250+",
        label: "Expert Faculty",
        icon: "UserCircle",
        color: "from-purple-500 to-pink-500",
      },
      {
        id: 3,
        value: "98%",
        label: "Board Results",
        icon: "Trophy",
        color: "from-yellow-500 to-orange-500",
      },
      {
        id: 4,
        value: "50+",
        label: "Years of Excellence",
        icon: "Calendar",
        color: "from-green-500 to-teal-500",
      },
    ],
  },

  // Academic Achievements Section - NEW
  academicAchievements: {
    enabled: true,
    title: "Academic Toppers",
    subtitle: "Celebrating Our Brilliant Minds",
    class10: {
      title: "Class 10 Toppers",
      students: [
        { id: 1, name: "Aarav Sharma", percentage: "98.6%", address: "Knowledge City, Block A", image: "https://randomuser.me/api/portraits/men/11.jpg", rank: 1 },
        { id: 2, name: "Ananya Patel", percentage: "98.2%", address: "Knowledge City, Block B", image: "https://randomuser.me/api/portraits/women/12.jpg", rank: 2 },
        { id: 3, name: "Vivaan Gupta", percentage: "97.8%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/men/13.jpg", rank: 3 },
        { id: 4, name: "Diya Singh", percentage: "97.5%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/women/14.jpg", rank: 4 },
        { id: 5, name: "Reyansh Kumar", percentage: "97.2%", address: "Knowledge City, Block C", image: "https://randomuser.me/api/portraits/men/15.jpg", rank: 5 },
        { id: 6, name: "Ishita Verma", percentage: "96.8%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/women/16.jpg", rank: 6 },
        { id: 7, name: "Arjun Reddy", percentage: "96.5%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/men/17.jpg", rank: 7 },
        { id: 8, name: "Myra Joshi", percentage: "96.2%", address: "Knowledge City, Block A", image: "https://randomuser.me/api/portraits/women/18.jpg", rank: 8 },
        { id: 9, name: "Kabir Malhotra", percentage: "95.9%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/men/19.jpg", rank: 9 },
        { id: 10, name: "Saanvi Desai", percentage: "95.5%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/women/20.jpg", rank: 10 },
      ],
    },
    class12: {
      title: "Class 12 Toppers",
      students: [
        { id: 11, name: "Rohan Mehta", percentage: "97.8%", address: "Knowledge City, Block D", image: "https://randomuser.me/api/portraits/men/21.jpg", rank: 1 },
        { id: 12, name: "Shreya Agarwal", percentage: "97.4%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/women/22.jpg", rank: 2 },
        { id: 13, name: "Aditya Nair", percentage: "97.0%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/men/23.jpg", rank: 3 },
        { id: 14, name: "Pari Sinha", percentage: "96.6%", address: "Knowledge City, Block A", image: "https://randomuser.me/api/portraits/women/24.jpg", rank: 4 },
        { id: 15, name: "Yash Chauhan", percentage: "96.3%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/men/25.jpg", rank: 5 },
        { id: 16, name: "Kiara Kapoor", percentage: "95.9%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/women/26.jpg", rank: 6 },
        { id: 17, name: "Dev Thakur", percentage: "95.5%", address: "Knowledge City, Block B", image: "https://randomuser.me/api/portraits/men/27.jpg", rank: 7 },
        { id: 18, name: "Navya Saxena", percentage: "95.1%", address: "Education Avenue", image: "https://randomuser.me/api/portraits/women/28.jpg", rank: 8 },
        { id: 19, name: "Krish Oberoi", percentage: "94.8%", address: "Scholar Lane", image: "https://randomuser.me/api/portraits/men/29.jpg", rank: 9 },
        { id: 20, name: "Ananya Kulkarni", percentage: "94.4%", address: "Knowledge City, Block C", image: "https://randomuser.me/api/portraits/women/30.jpg", rank: 10 },
      ],
    },
  },

  // Features/Services Section
  features: {
    enabled: true,
    title: "Why Choose Us",
    subtitle: "What Makes Us Different",
    features: [
      {
        id: 1,
        title: "Quality Education",
        description: "Student-centric learning with modern teaching methodologies",
        icon: "GraduationCap",
        color: "blue",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format",
      },
      {
        id: 2,
        title: "Expert Faculty",
        description: "Highly qualified and experienced teachers",
        icon: "UserCircle",
        color: "purple",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&auto=format",
      },
      {
        id: 3,
        title: "Smart Classrooms",
        description: "Technology-enabled learning environment",
        icon: "Laptop",
        color: "green",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&auto=format",
      },
      {
        id: 4,
        title: "Sports Facilities",
        description: "Indoor & outdoor sports complex",
        icon: "SportsIcon",
        color: "orange",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&auto=format",
      },
      {
        id: 5,
        title: "Library Resources",
        description: "Vast collection of books and digital resources",
        icon: "BookOpen",
        color: "red",
        image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&auto=format",
      },
      {
        id: 6,
        title: "Safe Transport",
        description: "GPS-enabled school bus service",
        icon: "Bus",
        color: "indigo",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&auto=format",
      },
    ],
  },

  // About Section
  about: {
    enabled: true,
    title: "About Our School",
    subtitle: "Shaping Future Leaders Since 1985",
    description: "Sunrise Public School is a premier educational institution committed to providing holistic education that nurtures young minds into responsible global citizens. Our state-of-the-art campus, experienced faculty, and innovative teaching methods ensure every child reaches their full potential.",
    mission: "To provide quality education that develops intellectual curiosity, moral values, and leadership skills.",
    vision: "To be a center of educational excellence producing responsible global citizens.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2070&auto=format&fit=crop",
    features: [
      "35+ Years of Excellence",
      "5000+ Happy Students",
      "250+ Dedicated Faculty",
      "Smart Classrooms",
      "Sports Complex",
      "Transport Facility",
    ],
    buttonText: "Read More",
    buttonLink: "/about",
  },

  // Programs/Sections
  programs: {
    enabled: true,
    title: "Our Programs",
    subtitle: "Comprehensive Educational Programs",
    programs: [
      {
        id: 1,
        name: "Pre-Primary",
        grade: "Nursery - UKG",
        ageGroup: "3-5 Years",
        description: "Play-based learning with focus on social skills",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format",
        features: ["Activity-based learning", "Qualified teachers", "Safe environment"],
        icon: "School",
      },
      {
        id: 2,
        name: "Primary School",
        grade: "Class 1 - 5",
        ageGroup: "6-10 Years",
        description: "Foundation building with modern curriculum",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format",
        features: ["Smart classrooms", "STEM education", "Language lab"],
        icon: "School",
      },
      {
        id: 3,
        name: "Middle School",
        grade: "Class 6 - 8",
        ageGroup: "11-13 Years",
        description: "Exploratory learning with subject specialization",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format",
        features: ["Advanced labs", "Career guidance", "Competitions"],
        icon: "Microscope",
      },
      {
        id: 4,
        name: "High School",
        grade: "Class 9 - 12",
        ageGroup: "14-17 Years",
        description: "Board preparation with career counseling",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format",
        features: ["Board coaching", "Entrance prep", "Career guidance"],
        icon: "University",
      },
    ],
  },

  // Gallery Section
  gallery: {
    enabled: true,
    title: "Campus Gallery",
    subtitle: "A Glimpse of Our Campus Life",
    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format",
        title: "School Building",
        category: "Infrastructure",
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format",
        title: "Classroom",
        category: "Academics",
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format",
        title: "Sports Day",
        category: "Events",
      },
      {
        id: 4,
        url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format",
        title: "Library",
        category: "Facilities",
      },
      {
        id: 5,
        url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format",
        title: "Science Lab",
        category: "Academics",
      },
      {
        id: 6,
        url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format",
        title: "Sports Ground",
        category: "Sports",
      },
    ],
  },

  // Testimonials Section
  testimonials: {
    enabled: true,
    title: "What Parents Say",
    subtitle: "Trusted by Thousands of Parents",
    testimonials: [
      {
        id: 1,
        name: "Rahul Sharma",
        role: "Parent of Class 10 Student",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        rating: 5,
        text: "Excellent school with great infrastructure and caring teachers. My son has shown remarkable improvement.",
        date: "2024",
      },
      {
        id: 2,
        name: "Priya Patel",
        role: "Parent of Class 5 Student",
        image: "https://randomuser.me/api/portraits/women/2.jpg",
        rating: 5,
        text: "The holistic development approach is amazing. My daughter loves going to school every day.",
        date: "2024",
      },
      {
        id: 3,
        name: "Amit Kumar",
        role: "Alumni Parent",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
        rating: 4,
        text: "Best decision we made for our child's education. The faculty is very supportive and professional.",
        date: "2023",
      },
    ],
  },

  // CTA Section
  cta: {
    enabled: true,
    title: "Ready to Join Our School?",
    subtitle: "Admissions Open for Academic Year 2024-25",
    description: "Limited seats available. Apply now for a bright future.",
    primaryButton: {
      text: "Apply for Admission",
      link: "/admissions",
      type: "primary",
    },
    secondaryButton: {
      text: "Contact Us",
      link: "/contact",
      type: "secondary",
    },
    backgroundImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&auto=format",
  },

  // Blog/News Section
  blog: {
    enabled: true,
    title: "Latest News & Updates",
    subtitle: "Stay Informed with School Events",
    posts: [
      {
        id: 1,
        title: "Annual Sports Day 2024",
        date: "March 15, 2024",
        category: "Event",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format",
        excerpt: "Join us for the annual sports day celebration...",
        link: "/news/sports-day-2024",
      },
      {
        id: 2,
        title: "Parent-Teacher Meeting",
        date: "March 20, 2024",
        category: "Meeting",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format",
        excerpt: "Schedule for parent-teacher meeting released...",
        link: "/news/ptm-march-2024",
      },
      {
        id: 3,
        title: "Science Exhibition 2024",
        date: "March 25, 2024",
        category: "Competition",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format",
        excerpt: "Students showcase innovative projects...",
        link: "/news/science-exhibition",
      },
    ],
  },

 
  
};

export default homeConfig;