const academicsConfig = {
  enabled: true,

  // Hero Section
  hero: {
    title: "Academic Excellence",
    subtitle: "Nurturing Minds, Building Futures",
    description:
      "A comprehensive curriculum designed to develop critical thinking, creativity, and character. Our academic framework blends traditional wisdom with modern pedagogical approaches.",
    badge: "CBSE Curriculum",
    buttonText: "Open Admissions",
    buttonLink: "/admissions",
    image:
      "https://www.insightacademy.in/assets/img/sl3.jpeg",
  },

  stats: [
    { value: "98%", label: "Board Exam Results" },
    { value: "45+", label: "Expert Faculty" },
    { value: "15:1", label: "Student-Teacher Ratio" },
  ],

  // Academic Levels
  academicLevels: {
    enabled: true,
    title: "Academic Journey",
    subtitle: "Holistic Education for Every Stage",
    description:
      "Age-appropriate curriculum designed to meet developmental needs at every milestone",
    items: [
      {
        id: 1,
        title: "Pre-Primary",
        ageGroup: "Ages 3-5",
        icon: "FaBaby",
        color: "from-pink-500 to-rose-500",
        description:
          "Play-based learning environment that nurtures curiosity and social skills.",
        features: [
          "Montessori Approach",
          "Activity-Based Learning",
          "Social & Emotional Development",
          "Creative Arts & Music",
          "Outdoor Play Areas",
          "Storytelling Sessions",
        ],
        subjects: [
          "Language Development",
          "Numeracy Skills",
          "Environmental Awareness",
          "Art & Craft",
        ],
        image:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600",
      },
      {
        id: 2,
        title: "Primary School",
        ageGroup: "Grades 1-5",
        icon: "FaBookOpen",
        color: "from-blue-500 to-cyan-500",
        description:
          "Building strong foundations in core subjects with experiential learning.",
        features: [
          "Concept-Based Learning",
          "STEM Integration",
          "Language Labs",
          "Library Periods",
          "Field Trips",
          "Sports & Games",
        ],
        subjects: [
          "English",
          "Mathematics",
          "Science",
          "Social Studies",
          "Hindi/Sanskrit",
          "Computer Science",
        ],
        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
      },
      {
        id: 3,
        title: "Middle School",
        ageGroup: "Grades 6-8",
        icon: "FaFlask",
        color: "from-green-500 to-emerald-500",
        description:
          "Developing analytical thinking and subject specialization.",
        features: [
          "Advanced Science Labs",
          "Mathematics Lab",
          "Research Projects",
          "Skill Development",
          "Competitive Exam Prep",
          "Career Guidance",
        ],
        subjects: [
          "Advanced Mathematics",
          "General Science",
          "Social Sciences",
          "Multiple Languages",
          "AI & Robotics",
        ],
        image:
          "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600",
      },
      {
        id: 4,
        title: "High School",
        ageGroup: "Grades 9-12",
        icon: "FaChalkboardTeacher",
        color: "from-purple-500 to-indigo-500",
        description:
          "Career-focused education with CBSE curriculum and coaching for competitive exams.",
        features: [
          "Subject Specialization",
          "JEE/NEET Coaching",
          "Career Counseling",
          "Internship Programs",
          "College Preparation",
          "Leadership Training",
        ],
        subjects: [
          "Science Stream",
          "Commerce Stream",
          "Humanities Stream",
          "Computer Science",
        ],
        image:
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600",
      },
    ],
  },

  // Curriculum Highlights
  curriculum: {
    enabled: true,
    title: "Our Curriculum Approach",
    subtitle: "Beyond Textbooks",
    description:
      "Innovative teaching methodologies that prepare students for the future",
    items: [
      {
        id: 1,
        title: "Experiential Learning",
        icon: "FaFlask",
        color: "from-blue-500 to-cyan-500",
        description:
          "Hands-on experiments, projects, and real-world applications that make learning memorable and meaningful.",
        stats: "85% Better Retention",
      },
      {
        id: 2,
        title: "STEAM Education",
        icon: "FaLaptopCode",
        color: "from-purple-500 to-pink-500",
        description:
          "Integrated approach combining Science, Technology, Engineering, Arts, and Mathematics for holistic development.",
        stats: "Future-Ready Skills",
      },
      {
        id: 3,
        title: "Digital Classrooms",
        icon: "FaRobot",
        color: "from-green-500 to-emerald-500",
        description:
          "Smart boards, tablets, and e-learning platforms enhancing interactive and personalized learning.",
        stats: "100% Digital Access",
      },
      {
        id: 4,
        title: "Assessment Reforms",
        icon: "FaMedal",
        color: "from-orange-500 to-red-500",
        description:
          "Continuous and comprehensive evaluation focusing on conceptual understanding and skill development.",
        stats: "360° Assessment",
      },
    ],
  },

  // Subjects Offered
  subjects: {
    enabled: true,
    title: "Subjects Offered",
    subtitle: "Diverse Academic Choices",
    description:
      "Wide range of subjects across streams to match student aspirations",
    streams: [
      {
        id: 1,
        name: "Science Stream",
        icon: "FaFlask",
        color: "from-blue-500 to-cyan-500",
        subjects: [
          "Physics",
          "Chemistry",
          "Mathematics",
          "Biology",
          "Computer Science",
          "English Core",
        ],
        careers: [
          "Engineering",
          "Medicine",
          "Research",
          "Data Science",
          "Biotechnology",
        ],
      },
      {
        id: 2,
        name: "Commerce Stream",
        icon: "FaBuilding",
        color: "from-green-500 to-emerald-500",
        subjects: [
          "Accountancy",
          "Business Studies",
          "Economics",
          "Mathematics",
          "Informatics Practices",
          "English Core",
        ],
        careers: ["CA", "CS", "MBA", "Banking", "Entrepreneurship"],
      },
      {
        id: 3,
        name: "Humanities Stream",
        icon: "FaBookOpen",
        color: "from-purple-500 to-pink-500",
        subjects: [
          "History",
          "Political Science",
          "Geography",
          "Psychology",
          "Sociology",
          "English Core",
        ],
        careers: [
          "Civil Services",
          "Law",
          "Journalism",
          "Psychology",
          "Social Work",
        ],
      },
    ],
  },

  // Faculty Excellence
  faculty: {
    enabled: true,
    title: "Our Distinguished Faculty",
    subtitle: "Mentors Who Inspire",
    description: "Experienced educators dedicated to nurturing young minds",
    items: [
      {
        id: 1,
        name: "Dr. Priya Sharma",
        designation: "Head of Science Department",
        qualification: "Ph.D. in Physics, 15+ years experience",
        expertise: "Physics, Research Methodology",
        icon: "FaChalkboardTeacher",
        color: "from-blue-500 to-cyan-500",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
        achievements: "Published 20+ research papers",
      },
      {
        id: 2,
        name: "Prof. Amit Kumar",
        designation: "Mathematics Faculty",
        qualification: "M.Sc. in Mathematics, Olympiad Trainer",
        expertise: "Advanced Mathematics, Vedic Maths",
        icon: "FaAward",
        color: "from-purple-500 to-pink-500",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
        achievements: "National Award for Teaching Excellence",
      },
      {
        id: 3,
        name: "Ms. Neha Gupta",
        designation: "Head of Languages",
        qualification: "M.A. in English Literature, Cambridge Certified",
        expertise: "English, Communication Skills",
        icon: "FaBookOpen",
        color: "from-green-500 to-emerald-500",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
        achievements: "British Council Certified Trainer",
      },
      {
        id: 4,
        name: "Dr. Rajesh Verma",
        designation: "Head of Commerce",
        qualification: "Ph.D. in Economics, CA (Inter)",
        expertise: "Economics, Business Studies",
        icon: "FaBuilding",
        color: "from-orange-500 to-red-500",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        achievements: "Corporate Training Expert",
      },
    ],
  },

  // Academic Notices (Public Notices)
  academicNotices: {
    enabled: true,
    title: "Academic Notices",
    subtitle: "Public Notices & Announcements",
    description:
      "Important academic updates and public notices accessible to all students, parents, and visitors.",
    notices: [
      {
        id: 1,
        title: "Admissions Open for 2024-25 Session",
        category: "Admission",
        date: "10 April 2024",
        priority: "High",
        description:
          "Applications are now open for Pre-Primary to Senior Secondary classes. Interested parents may visit the admissions office or apply online.",
        audience: "All Visitors",
        
      },
      {
        id: 2,
        title: "Unit Test - I Schedule Released",
        category: "Examination",
        date: "22 June 2024",
        priority: "Medium",
        description:
          "Unit Test - I timetable for Grades 1 to 12 has been published. Students are advised to check their class-wise schedule.",
        audience: "Students & Parents",
    
      },
      {
        id: 3,
        title: "Science Exhibition Registration Notice",
        category: "Event",
        date: "15 July 2024",
        priority: "Medium",
        description:
          "Students interested in participating in the annual science exhibition must register their project proposals before the deadline.",
        audience: "Middle & High School",
    
      },
      {
        id: 4,
        title: "Half-Yearly Examination Guidelines",
        category: "Academic",
        date: "18 August 2024",
        priority: "High",
        description:
          "Guidelines regarding reporting time, exam discipline, admit card instructions, and stationery rules have been issued.",
        audience: "Grades 6-12",
        
      },
      {
        id: 5,
        title: "Parent-Teacher Meeting Public Notice",
        category: "PTM",
        date: "05 September 2024",
        priority: "Low",
        description:
          "A Parent-Teacher Meeting will be conducted after the half-yearly assessment to discuss student progress and development.",
        audience: "Parents",
        
      },
      {
        id: 6,
        title: "Pre-Board Examination Notice",
        category: "Board Prep",
        date: "08 January 2025",
        priority: "High",
        description:
          "Class X and XII students must note the pre-board exam dates, seating arrangements, and preparation support schedule.",
        audience: "Class X & XII",
        
      },
    ],
  },

  // Co-Scholastic Areas
  coScholastic: {
    enabled: true,
    title: "Holistic Development",
    subtitle: "Beyond Academics",
    description: "Nurturing talents and life skills through diverse activities",
    categories: [
      {
        id: 1,
        title: "Visual & Performing Arts",
        icon: "FaPaintBrush",
        color: "from-pink-500 to-rose-500",
        activities: [
          "Painting",
          "Sketching",
          "Pottery",
          "Dance",
          "Music",
          "Drama",
          "Photography",
        ],
      },
      {
        id: 2,
        title: "Sports & Athletics",
        icon: "FaMedal",
        color: "from-green-500 to-emerald-500",
        activities: [
          "Cricket",
          "Football",
          "Basketball",
          "Swimming",
          "Chess",
          "Yoga",
          "Martial Arts",
        ],
      },
      {
        id: 3,
        title: "Clubs & Societies",
        icon: "FaUsers",
        color: "from-blue-500 to-cyan-500",
        activities: [
          "Robotics Club",
          "Debating Society",
          "Eco Club",
          "Literary Club",
          "Math Club",
          "Science Forum",
        ],
      },
      {
        id: 4,
        title: "Life Skills",
        icon: "FaHandshake",
        color: "from-purple-500 to-indigo-500",
        activities: [
          "Leadership Training",
          "Public Speaking",
          "Financial Literacy",
          "First Aid",
          "Cooking",
          "Gardening",
        ],
      },
    ],
  },

  // Academic Achievements
  achievements: {
    enabled: true,
    title: "Academic Excellence",
    subtitle: "Our Top Achievers",
    description: "Celebrating the success stories of our students",
    items: [
      {
        year: "2023-24",
        title: "Board Toppers",
        count: "5 in Top 100",
        description: "98.6% Highest Percentage",
      },
      {
        year: "2022-23",
        title: "JEE Advanced",
        count: "12 Qualifiers",
        description: "2 under AIR 1000",
      },
      {
        year: "2021-22",
        title: "NEET Success",
        count: "18 Qualifiers",
        description: "4 under AIR 5000",
      },
      {
        year: "2020-21",
        title: "Olympiad Winners",
        count: "45 Medals",
        description: "International Recognition",
      },
    ],
  },

  // Academic Resources
  resources: {
    enabled: true,
    title: "Academic Resources",
    subtitle: "Learning Beyond Classroom",
    description:
      "State-of-the-art facilities and resources for enhanced learning",
    items: [
      {
        id: 1,
        title: "Digital Library",
        icon: "FaBookOpen",
        color: "from-blue-500 to-cyan-500",
        description:
          "15,000+ books, e-journals, and research papers accessible 24/7",
      },
      {
        id: 2,
        title: "Smart Classrooms",
        icon: "FaLaptopCode",
        color: "from-green-500 to-emerald-500",
        description: "Interactive panels with AI-powered learning solutions",
      },
      {
        id: 3,
        title: "Advanced Labs",
        icon: "FaFlask",
        color: "from-purple-500 to-pink-500",
        description:
          "Physics, Chemistry, Biology, Computer, and Math Labs",
      },
      {
        id: 4,
        title: "Learning Management System",
        icon: "FaRobot",
        color: "from-orange-500 to-red-500",
        description:
          "24/7 access to study materials, assignments, and recorded lectures",
      },
    ],
  },

  // Admission Process
  admissionProcess: {
    enabled: true,
    title: "Admission Process",
    subtitle: "Simple & Transparent",
    description:
      "At St. Joseph's Higher Secondary School, we have a simple admission procedure comprising the following 5 steps:",
    steps: [
      {
        id: 1,
        title: "School Visit by the Parents/Guardians",
        icon: "FaBuilding",
        color: "from-blue-500 to-cyan-500",
        description:
          "We believe that each prospective parent/guardian must know all that is needed to be known for a decision to be taken.",
        subSteps: [
          "Parent/guardian arrival and welcome at the reception",
          "Initial conversation in which the School overview is provided",
          "Collection of Information about the children or ward/s",
          "Presentation on the School is made, and associated queries are handled",
          "Tour of the School is provided while ensuring no classes get disturbed",
          "Any remaining queries are attended to by the School representative",
          "Interaction with School Principal for detailed understanding",
          "Briefing about the admission process and feedback collection",
          "Prospectus and brochure handed over to interested parents",
          "Feedback uploaded in School ERP for monthly review",
        ],
      },
      {
        id: 2,
        title: "Registration",
        icon: "FaClipboardList",
        color: "from-green-500 to-emerald-500",
        description:
          "This step is applicable only to parents/guardians who take the prospectus and brochure for their children or ward/s.",
        subSteps: [
          "Interested parents offered to fill in the registration form",
          "Child/ward provided with a unique Registration ID",
          "Registration details filled in Enterprise Resource Planning (ERP) software",
        ],
      },
      {
        id: 3,
        title: "Admission Test & Interaction",
        icon: "FaChalkboardTeacher",
        color: "from-purple-500 to-indigo-500",
        description:
          "A comprehensive evaluation to understand the student's potential.",
        subSteps: [
          "Personal interview with Principal or class teacher (till class V)",
          "Written test for admission in higher grades (class VI onwards)",
          "Student clearing the test and interaction invited for admission",
        ],
      },
      {
        id: 4,
        title: "Documents Acceptance & Verification",
        icon: "FaFileAlt",
        color: "from-orange-500 to-red-500",
        description:
          "Once the admission test is successfully completed, parents need to submit the following documents:",
        subSteps: [
          "Completed application form",
          "Progress Report of the last class attended (for Class II and above)",
          "Previous school record form",
          "Two recent passport size photographs of the student",
          "Two recent passport size photographs of the parents/guardian",
          "Proof of residence (Electricity Bill, Lease Deed, Bank Statement, etc.)",
          "Copy of Aadhaar Card",
          "Transfer Certificate from the previous school",
          "Medical History",
          "Aadhaar card of the student",
        ],
      },
      {
        id: 5,
        title: "Admission Offer",
        icon: "FaMedal",
        color: "from-rose-500 to-pink-500",
        description:
          "The admission offer is made based upon all the above steps getting successfully completed.",
        subSteps: [
          "Interested parents fill in the admission form",
          "Admission details are filled in ERP",
          "Child/ward provided with a unique Admission ID",
          "Fee is collected for the corresponding session",
        ],
      },
    ],
    importantNotes: [
      "Admission is granted purely on merit and availability of seats",
      "The school management reserves the right to accept or reject any admission",
      "Registration fee is non-refundable under any circumstances",
      "Incomplete application forms will be rejected",
    ],
  },

  // Rules & Regulations
  rulesRegulations: {
    enabled: true,
    title: "Rules & Regulations",
    subtitle: "Discipline & Code of Conduct",
    description:
      "We believe in maintaining high standards of discipline and ethical conduct",
    categories: [
      {
        id: 1,
        title: "Attendance Rules",
        icon: "FaClock",
        color: "from-blue-500 to-cyan-500",
        rules: [
          "Minimum 75% attendance is mandatory for appearing in examinations",
          "Regular late coming will attract disciplinary action",
          "Prior application for leave must be submitted in writing",
          "Medical certificate required for absence due to illness exceeding 3 days",
          "Students must arrive at school by 7:45 AM sharp",
        ],
      },
      {
        id: 2,
        title: "Uniform & Appearance",
        icon: "FaTshirt",
        color: "from-green-500 to-emerald-500",
        rules: [
          "Complete school uniform is compulsory on all working days",
          "Hair must be neatly trimmed and properly groomed",
          "Nails should be clean and regularly trimmed",
          "Jewelry and makeup are strictly prohibited",
          "Sports uniform to be worn only on designated sports days",
        ],
      },
      {
        id: 3,
        title: "Academic Conduct",
        icon: "FaBookOpen",
        color: "from-purple-500 to-pink-500",
        rules: [
          "Homework must be submitted on time",
          "Malpractice during examinations will lead to strict action",
          "Use of mobile phones is strictly prohibited in school premises",
          "Respect towards teachers and staff is mandatory",
          "School property must be handled with care",
        ],
      },
      {
        id: 4,
        title: "Parent's Responsibilities",
        icon: "FaUsers",
        color: "from-orange-500 to-red-500",
        rules: [
          "Parents must attend all Parent-Teacher Meetings",
          "Check school diary daily for updates and sign accordingly",
          "Inform school immediately about any change in address or contact",
          "Cooperate with school authorities in enforcing discipline",
          "Ensure child prepares well for examinations",
        ],
      },
      {
        id: 5,
        title: "Disciplinary Actions",
        icon: "FaShieldAlt",
        color: "from-red-500 to-rose-500",
        rules: [
          "Ragging in any form is strictly prohibited",
          "Bullying or harassment leads to immediate suspension",
          "Damage to school property will invite penalty",
          "Repeated violations may lead to expulsion",
          "Parent's meeting with Principal for serious offenses",
        ],
      },
      {
        id: 6,
        title: "General Rules",
        icon: "FaCheckCircle",
        color: "from-indigo-500 to-blue-500",
        rules: [
          "School diary must be brought to school daily",
          "Bicycles must be parked in designated area only",
          "No student shall leave school premises during school hours",
          "Birthday celebrations allowed only with prior permission",
          "Students must speak in English within school campus",
        ],
      },
    ],
  },

  // Fee Structure
  feeStructure: {
    enabled: true,
    title: "Fee Structure",
    subtitle: "2024-25 Academic Session",
    description: "Transparent and affordable fee structure for quality education",
    categories: [
      {
        level: "Pre-Primary (Nursery, LKG, UKG)",
        annualFees: "₹45,000",
        admissionFee: "₹10,000",
        cautionDeposit: "₹5,000",
        otherCharges: "₹8,000",
      },
      {
        level: "Primary School (Grades 1-5)",
        annualFees: "₹55,000",
        admissionFee: "₹12,000",
        cautionDeposit: "₹5,000",
        otherCharges: "₹10,000",
      },
      {
        level: "Middle School (Grades 6-8)",
        annualFees: "₹65,000",
        admissionFee: "₹15,000",
        cautionDeposit: "₹5,000",
        otherCharges: "₹12,000",
      },
      {
        level: "High School (Grades 9-10)",
        annualFees: "₹75,000",
        admissionFee: "₹18,000",
        cautionDeposit: "₹5,000",
        otherCharges: "₹15,000",
      },
      {
        level: "Senior Secondary (Grades 11-12)",
        annualFees: "₹85,000",
        admissionFee: "₹20,000",
        cautionDeposit: "₹5,000",
        otherCharges: "₹18,000",
      },
    ],
    paymentSchedule: [
      "Term I (April - July): 40% of Annual Fees + Full Annual Charges",
      "Term II (August - November): 30% of Annual Fees",
      "Term III (December - March): 30% of Annual Fees",
    ],
    concessions: [
      "Sibling Concession: 10% off on tuition fee for second child",
      "Alumni Concession: 15% off on tuition fee",
      "Single Parent/Defense Personnel: 10% off",
      "Merit-based scholarships available for top performers",
    ],
  },

  // CTA Section
  cta: {
    enabled: true,
    title: "Ready to Begin Your Academic Journey?",
    subtitle: "Admissions Open for 2024-25 Session",
    buttonText: "Apply Now",
    buttonLink: "/admissions",
    backgroundImage:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920",
  },
};

export default academicsConfig;
