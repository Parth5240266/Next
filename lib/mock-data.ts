import type {
  ActivityItem,
  AuthorRequest,
  Category,
  Comment,
  Post,
  Tag,
  User,
} from "./types";

export const currentUser: User = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  bio: "Avid reader and tech enthusiast. Always looking for the next great story.",
  role: "reader",
  status: "active",
  socialLinks: {
    twitter: "@alexmorgan",
    github: "alexmorgan",
  },
  joinedAt: "2025-11-15",
  authorRequestStatus: "not_requested",
};

export const users: User[] = [
  currentUser,
  {
    id: "u2",
    name: "Sarah Chen",
    email: "sarah@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    bio: "Staff writer covering design, culture, and the craft of storytelling.",
    role: "author",
    status: "active",
    socialLinks: { twitter: "@sarahchen", website: "sarahchen.com" },
    joinedAt: "2024-03-10",
  },
  {
    id: "u3",
    name: "Marcus Webb",
    email: "marcus@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    bio: "Essays on technology, philosophy, and the human condition.",
    role: "author",
    status: "active",
    joinedAt: "2024-06-22",
  },
  {
    id: "u4",
    name: "Admin User",
    email: "admin@inkwell.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
    role: "admin",
    status: "active",
    joinedAt: "2024-01-01",
  },
  {
    id: "u5",
    name: "Jamie Rivera",
    email: "jamie@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie",
    role: "reader",
    status: "active",
    joinedAt: "2025-12-01",
    authorRequestStatus: "pending",
  },
];

export const categories: Category[] = [
  { id: "c1", name: "Design", slug: "design", postCount: 12, order: 1 },
  { id: "c2", name: "Technology", slug: "technology", postCount: 18, order: 2 },
  { id: "c3", name: "Culture", slug: "culture", postCount: 9, order: 3 },
  { id: "c4", name: "Writing", slug: "writing", postCount: 7, order: 4 },
  { id: "c5", name: "Productivity", slug: "productivity", postCount: 5, order: 5 },
];

export const tags: Tag[] = [
  { id: "t1", name: "Typography", slug: "typography", postCount: 6 },
  { id: "t2", name: "UX", slug: "ux", postCount: 8 },
  { id: "t3", name: "AI", slug: "ai", postCount: 11 },
  { id: "t4", name: "Creativity", slug: "creativity", postCount: 4 },
  { id: "t5", name: "Startups", slug: "startups", postCount: 7 },
];

const sampleContent = `
<p>The best writing doesn't announce itself. It draws you in with a quiet confidence — a well-chosen word, a rhythm that feels inevitable, a thought that arrives just when you need it.</p>

<h2>The craft of attention</h2>
<p>In an age of infinite scroll, the writer's greatest challenge isn't finding an audience. It's earning their attention, one sentence at a time. This means respecting the reader's time as sacred.</p>

<blockquote>Good prose is like a windowpane — you notice it only when there are smudges.</blockquote>

<p>Consider the opening line. Not as a hook, but as an invitation. The reader should feel welcomed, not manipulated. They should sense that someone thoughtful is on the other side of the screen.</p>

<h3>Practical principles</h3>
<ul>
  <li>Write for one person, not an audience</li>
  <li>Cut everything that doesn't serve the reader</li>
  <li>Let ideas breathe with whitespace</li>
  <li>Revise until it sounds like you on your best day</li>
</ul>

<p>The tools change. The platforms evolve. But the fundamentals of clear, honest writing remain constant. That's the craft worth pursuing.</p>
`;

export const posts: Post[] = [
  {
    id: "p1",
    title: "The Art of Slow Reading in a Fast World",
    slug: "art-of-slow-reading",
    excerpt:
      "Why taking your time with great writing might be the most radical act of self-care in the digital age.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=630&fit=crop",
    author: users[1],
    category: categories[2],
    tags: [tags[3], tags[0]],
    status: "published",
    readTime: 8,
    views: 12450,
    likes: 342,
    commentCount: 28,
    publishedAt: "2026-07-10",
    createdAt: "2026-07-08",
    updatedAt: "2026-07-10",
    featured: true,
  },
  {
    id: "p2",
    title: "Design Systems for Writers, Not Just Developers",
    slug: "design-systems-for-writers",
    excerpt:
      "How editorial design systems help teams publish consistently beautiful content at scale.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=630&fit=crop",
    author: users[1],
    category: categories[0],
    tags: [tags[0], tags[1]],
    status: "published",
    readTime: 6,
    views: 8920,
    likes: 198,
    commentCount: 15,
    publishedAt: "2026-07-08",
    createdAt: "2026-07-05",
    updatedAt: "2026-07-08",
  },
  {
    id: "p3",
    title: "What AI Can't Replace About Human Storytelling",
    slug: "ai-cant-replace-storytelling",
    excerpt:
      "Machines can generate text, but they can't generate meaning. Here's why the human voice still matters.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=630&fit=crop",
    author: users[2],
    category: categories[1],
    tags: [tags[2], tags[3]],
    status: "published",
    readTime: 10,
    views: 15600,
    likes: 521,
    commentCount: 67,
    publishedAt: "2026-07-05",
    createdAt: "2026-07-01",
    updatedAt: "2026-07-05",
  },
  {
    id: "p4",
    title: "Building a Daily Writing Practice",
    slug: "daily-writing-practice",
    excerpt:
      "Small habits, big results. A practical guide to showing up at the blank page every single day.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1455390582260-0446dd2915fe?w=1200&h=630&fit=crop",
    author: users[2],
    category: categories[3],
    tags: [tags[3], tags[4]],
    status: "published",
    readTime: 5,
    views: 6780,
    likes: 156,
    commentCount: 22,
    publishedAt: "2026-07-01",
    createdAt: "2026-06-28",
    updatedAt: "2026-07-01",
  },
  {
    id: "p5",
    title: "The Future of Independent Publishing",
    slug: "future-independent-publishing",
    excerpt:
      "Newsletters, platforms, and the new economics of writing for a living without a publisher.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop",
    author: users[1],
    category: categories[4],
    tags: [tags[4]],
    status: "published",
    readTime: 7,
    views: 9340,
    likes: 234,
    commentCount: 31,
    publishedAt: "2026-06-28",
    createdAt: "2026-06-25",
    updatedAt: "2026-06-28",
  },
  {
    id: "p6",
    title: "Typography Choices That Elevate Your Writing",
    slug: "typography-choices-writing",
    excerpt:
      "Font pairing, line length, and spacing — the invisible design decisions that make prose a pleasure to read.",
    content: sampleContent,
    coverImage:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&h=630&fit=crop",
    author: users[2],
    category: categories[0],
    tags: [tags[0]],
    status: "published",
    readTime: 4,
    views: 4520,
    likes: 89,
    commentCount: 8,
    publishedAt: "2026-06-20",
    createdAt: "2026-06-18",
    updatedAt: "2026-06-20",
  },
  {
    id: "p7",
    title: "Draft: Notes on Remote Collaboration",
    slug: "notes-remote-collaboration",
    excerpt: "Work in progress on how distributed teams write together.",
    content: sampleContent,
    author: users[1],
    category: categories[1],
    tags: [tags[1]],
    status: "draft",
    readTime: 6,
    views: 0,
    likes: 0,
    commentCount: 0,
    createdAt: "2026-07-12",
    updatedAt: "2026-07-12",
  },
];

export const comments: Comment[] = [
  {
    id: "cm1",
    content:
      "This resonated deeply. I've been trying to read one article per day without skimming — it's harder than it sounds.",
    author: users[0],
    post: { id: "p1", title: posts[0].title, slug: posts[0].slug },
    createdAt: "2026-07-11",
    replies: [
      {
        id: "cm1r1",
        content: "Same here! The key for me was turning off notifications while reading.",
        author: users[1],
        post: { id: "p1", title: posts[0].title, slug: posts[0].slug },
        createdAt: "2026-07-11",
      },
    ],
  },
  {
    id: "cm2",
    content: "Great breakdown of editorial design systems. Sharing with my team.",
    author: users[4],
    post: { id: "p2", title: posts[2].title, slug: posts[2].slug },
    createdAt: "2026-07-09",
  },
  {
    id: "cm3",
    content: "The AI angle is thoughtful — not fear-mongering, just honest.",
    author: users[0],
    post: { id: "p3", title: posts[2].title, slug: posts[2].slug },
    createdAt: "2026-07-06",
  },
];

export const authorRequests: AuthorRequest[] = [
  {
    id: "ar1",
    user: users[4],
    message:
      "I've been an active reader for months and would love to share my thoughts on design and culture.",
    status: "pending",
    requestedAt: "2026-07-01",
    commentCount: 12,
    bookmarkCount: 8,
  },
];

export const activityFeed: ActivityItem[] = [
  {
    id: "a1",
    type: "post_published",
    message: 'Sarah Chen published "The Art of Slow Reading in a Fast World"',
    timestamp: "2026-07-10T14:30:00",
  },
  {
    id: "a2",
    type: "author_requested",
    message: "Jamie Rivera requested author access",
    timestamp: "2026-07-01T09:15:00",
  },
  {
    id: "a3",
    type: "user_joined",
    message: "Alex Morgan joined the platform",
    timestamp: "2025-11-15T11:00:00",
  },
  {
    id: "a4",
    type: "comment_added",
    message: 'New comment on "What AI Can\'t Replace About Human Storytelling"',
    timestamp: "2026-07-06T16:45:00",
  },
];

export const bookmarkedPostIds = ["p1", "p3", "p5"];

export function getPublishedPosts() {
  return posts.filter((p) => p.status === "published");
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(slug: string) {
  return getPublishedPosts().filter((p) => p.category.slug === slug);
}

export function getPostsByTag(slug: string) {
  return getPublishedPosts().filter((p) => p.tags.some((t) => t.slug === slug));
}

export function getPostsByAuthor(authorId: string) {
  return getPublishedPosts().filter((p) => p.author.id === authorId);
}

export function getAuthorById(id: string) {
  return users.find((u) => u.id === id);
}

export function searchPosts(query: string) {
  const q = query.toLowerCase();
  return getPublishedPosts().filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.author.name.toLowerCase().includes(q)
  );
}

export function getRelatedPosts(post: Post, limit = 3) {
  return getPublishedPosts()
    .filter((p) => p.id !== post.id && p.category.id === post.category.id)
    .slice(0, limit);
}

export function getCommentsForPost(postId: string) {
  return comments.filter((c) => c.post.id === postId);
}

export function getUserComments(userId: string) {
  return comments.filter((c) => c.author.id === userId);
}

export function getBookmarkedPosts() {
  return posts.filter((p) => bookmarkedPostIds.includes(p.id));
}

export function getAuthorStats(authorId: string) {
  const authorPosts = posts.filter((p) => p.author.id === authorId);
  return {
    totalPosts: authorPosts.length,
    publishedPosts: authorPosts.filter((p) => p.status === "published").length,
    totalViews: authorPosts.reduce((sum, p) => sum + p.views, 0),
    totalComments: authorPosts.reduce((sum, p) => sum + p.commentCount, 0),
    totalLikes: authorPosts.reduce((sum, p) => sum + p.likes, 0),
  };
}

export const siteConfig = {
  name: "Inkwell",
  tagline: "Stories worth slowing down for",
  description:
    "A modern publishing platform for thoughtful writers and curious readers.",
};
