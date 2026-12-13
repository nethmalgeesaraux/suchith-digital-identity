/* Shared site data: navigation, profile, journey chapters, pages content.
   Edit text here; the pages read everything from this file. */

// Landing-page sections (anchors on "/")
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Articles", href: "/#articles" },
  { label: "Contact", href: "/#contact" },
];

// Put the CV PDF in /public/cv.pdf
export const cvHref = "/cv.pdf";

/* ------------------------------------------------------------------ */
/*  PROFILE / ABOUT                                                    */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Suchith Gunarathna",
  title: "Innovative AI Specialist | Visionary Entrepreneur | Data Science & Machine Learning Expert",
  // Put your photo in /public/profile.jpg (empty = initials placeholder)
  photo: "",
  bio: [
    "As a Solution Architect, AI Innovator, and Entrepreneur, I have dedicated my career to bridging the gap between cutting-edge technology and real-world applications.",
    "With a proven track record in developing advanced AI systems and impactful distributed solutions, my expertise spans healthcare, agriculture, and creative AI applications.",
  ],
};

export const keyAchievements = [
  "Designed a Distributed Healthcare System to integrate hospitals, pharmacies, and labs, enabling seamless telemedicine and evidence-based patient care.",
  "Created a Mental Health Chatbot leveraging NLP and cloud computing for instant mental health support.",
  "Developed an AI-driven Virtual Buddha Project, a robotic preacher spreading Buddhist wisdom globally.",
  "Engineered AI-based Agricultural Solutions to enhance crop health through disease diagnosis and precision agriculture.",
  "Pioneered an AI Music Generation System, integrating voice cloning, melody generation, and copyright management.",
];

export const technicalExpertise = [
  { title: "AI / ML", items: ["Machine Learning", "NLP", "Deep Learning", "Computer Vision"] },
  { title: "Healthcare Technology", items: ["EHR", "API Integration", "Data Privacy & Security"] },
  { title: "Software Development", items: ["REST", "GraphQL", "gRPC", "Java", "Ballerina"] },
  { title: "Cloud & DevOps", items: ["Kubernetes", "Docker", "GitHub"] },
];

export const experience = [
  { role: "Founder", org: "Pahanmi (PVT) Ltd", text: "Leading innovative AI projects and AI-driven education initiatives." },
  { role: "Solution Engineer", org: "WSO2 Inc", text: "Architected integration solutions and drove customer success with WSO2 products." },
  { role: "Lecturer", org: "NIBM", text: "Delivered courses in Data Science, ERP, and programming." },
];

export const education = [
  { degree: "MSc in Data Science & AI", org: "University of Peradeniya", text: "Specialized in machine learning-driven crop disease diagnosis." },
  { degree: "BSc in Management Information Systems", org: "NSBM", text: "First-Class Honours; top of the batch with a groundbreaking healthcare project." },
];

export const awards = [
  "Global SAP HANA Innovation Award (3rd Place)",
  "Presidential Gold Medalist for academic and research excellence",
  "All-Island Cricket Champion (2001)",
];

export const vision =
  "Founder of Pahanmi eUniversity, dedicated to democratizing AI education, and Astakon Labs, driving AI product innovation across industries. Passionate about fostering technological transformation in Sri Lanka and globally.";

/* ------------------------------------------------------------------ */
/*  GALLERY / ARTICLES / CONTACT                                       */
/* ------------------------------------------------------------------ */

// 10 gallery items. Put images in /public/gallery/ and set src: "/gallery/1.jpg".
// Empty src shows a styled placeholder.
export const gallery = Array.from({ length: 10 }, (_, i) => ({
  title: `Moment ${String(i + 1).padStart(2, "0")}`,
  caption: "Add a caption for this photo",
  src: "",
}));

export const articles = [
  { tag: "Education", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "5 min read", href: "#" },
  { tag: "Innovation", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "7 min read", href: "#" },
  { tag: "Life", title: "Article title goes here", excerpt: "A short summary that makes the reader want to continue.", time: "4 min read", href: "#" },
];

/*
 * CONTACT DETAILS — replace every placeholder below with your real details.
 * Leave a social URL as "" to hide it from the contact section.
 * Leave availability as "" to hide the availability badge.
 */
export const contact = {
  email: "hello@example.com", // PLACEHOLDER: your real email
  phone: "+94 00 000 0000", // PLACEHOLDER: your phone number (shown as text)
  whatsapp: "94000000000", // PLACEHOLDER: WhatsApp number, digits only with country code
  location: "Your City, Country", // PLACEHOLDER: your location
  website: "https://example.com", // PLACEHOLDER: your portfolio URL
  availability: "", // e.g. "Open to collaborations in 2027"
};

export const socialLinks = [
  { label: "LinkedIn", href: "" },
  { label: "GitHub", href: "" },
  { label: "Facebook", href: "" },
  { label: "Instagram", href: "" },
  { label: "YouTube", href: "" },
  { label: "X", href: "" },
];

/* ------------------------------------------------------------------ */
/*  JOURNEY CHAPTERS                                                   */
/* ------------------------------------------------------------------ */

export type JourneyGroupTitle =
  | "Education & Career"
  | "Creative & Public Life"
  | "Personal Life";

export type JourneyChapter = {
  slug: string;
  label: string;
  group: JourneyGroupTitle;
  description: string;
};

export const journeyGroupTitles: JourneyGroupTitle[] = [
  "Education & Career",
  "Creative & Public Life",
  "Personal Life",
];

export const journeyChapters: JourneyChapter[] = [
  { slug: "student-life", label: "Student Life", group: "Education & Career", description: "The early years: curiosity, school days, and the first lessons that shaped me." },
  { slug: "university-life", label: "University Life", group: "Education & Career", description: "Campus years, new friendships, late-night projects, and learning to think for myself." },
  { slug: "engineer", label: "As an Engineer", group: "Education & Career", description: "Building real systems, solving practical problems, and turning ideas into working products." },
  { slug: "educator", label: "As an Educator", group: "Education & Career", description: "Sharing what I know, mentoring others, and learning as much from students as I teach." },
  { slug: "entrepreneur", label: "As an Entrepreneur", group: "Education & Career", description: "Taking risks, testing ideas, and building something of my own from the ground up." },
  { slug: "researcher", label: "As a Researcher", group: "Education & Career", description: "Asking better questions, exploring the unknown, and documenting what I discover." },
  { slug: "innovator", label: "As an Innovator", group: "Education & Career", description: "Finding new ways to solve old problems and pushing boundaries with technology." },
  { slug: "influencer", label: "As an Influencer", group: "Creative & Public Life", description: "Sharing perspectives that inspire people to learn, grow, and take action." },
  { slug: "astrologist", label: "As an Astrologist", group: "Creative & Public Life", description: "Exploring the study of stars, patterns, and the timeless questions they raise." },
  { slug: "author", label: "As an Author", group: "Creative & Public Life", description: "Putting thoughts into words: essays, articles, and stories worth reading." },
  { slug: "ai-artist", label: "As an AI Artist", group: "Creative & Public Life", description: "Collaborating with AI to create visual art that blends code, imagination, and taste." },
  { slug: "family-life", label: "Family Life", group: "Personal Life", description: "The people who grounded me, the home I return to, and the love that carries me forward." },
  { slug: "social-life", label: "Social Life", group: "Personal Life", description: "Friends, community, shared moments, and the conversations that keep life interesting." },
  { slug: "spiritual-life", label: "Spiritual Life", group: "Personal Life", description: "Inner reflection, values, gratitude, and the search for meaning beyond achievements." },
];

export const journeyHref = (slug: string) => `/journey/${slug}`;

export const getChapter = (slug: string) =>
  journeyChapters.find((c) => c.slug === slug);

/** Grouped version used by the My Journey dropdown (and mobile menu). */
export const journeyGroups = journeyGroupTitles.map((title) => ({
  title,
  items: journeyChapters
    .filter((c) => c.group === title)
    .map((c) => ({ label: c.label, slug: c.slug, href: journeyHref(c.slug) })),
}));
