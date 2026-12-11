/* Shared site data: navigation + journey chapters.
   Edit chapter text here; each chapter gets its own page at /journey/[slug]. */

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Articles", href: "/#articles" },
  { label: "Contact", href: "/#contact" },
];

export type JourneyChapter = {
  slug: string;
  label: string;
  group: JourneyGroupTitle;
  description: string;
};

export const journeyGroupTitles = [
  "Education & Career",
  "Creative & Public Life",
  "Personal Life",
] as const;

export type JourneyGroupTitle = (typeof journeyGroupTitles)[number];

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
