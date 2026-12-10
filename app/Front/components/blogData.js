export const DUMMY_BLOGS = [
  {
    id: 1,
    title: 'How Professionals Build A Magnetic Digital Presence In 2026',
    excerpt:
      'A practical blueprint to sharpen your profile, align your narrative, and attract meaningful opportunities online.',
    category: 'Branding',
    readTime: '6 min read',
    publishedAt: 'Apr 2, 2026',
    author: 'GrowSnap Team',
    slug: 'magnetic-digital-presence-2026',
    coverAccent: 'from-amber-100 via-orange-100 to-rose-100',
    content: [
      {
        heading: '1. Clarify Your Professional Positioning',
        body:
          'Start with one clear positioning sentence that explains who you help, how you help them, and what outcome you create. This removes confusion and makes your profile instantly memorable.',
      },
      {
        heading: '2. Upgrade Your Profile Narrative',
        body:
          'Your narrative should connect your past experience with your current mission. Keep it concise, outcome-driven, and written in a tone that reflects your leadership style.',
      },
      {
        heading: '3. Build A Repeatable Content Rhythm',
        body:
          'Consistency beats intensity. A simple weekly rhythm with one insight post, one practical tip, and one personal reflection can build trust much faster than occasional bursts of activity.',
      },
    ],
  },
  {
    id: 2,
    title: 'The Executive Profile Checklist: 10 Essentials You Should Not Skip',
    excerpt:
      'From profile imagery to executive title clarity, here are the non-negotiables for a high-trust public profile.',
    category: 'Guides',
    readTime: '8 min read',
    publishedAt: 'Mar 28, 2026',
    author: 'Editorial Desk',
    slug: 'executive-profile-checklist',
    coverAccent: 'from-cyan-100 via-blue-100 to-indigo-100',
    content: [
      {
        heading: '1. Start With A Credible Headline',
        body:
          'Your headline should communicate expertise and scope in one line. Avoid generic labels and focus on measurable value and audience relevance.',
      },
      {
        heading: '2. Make Contact Details Actionable',
        body:
          'Ensure email, phone, and organization details are accurate. Broken or outdated contact signals reduce trust immediately.',
      },
      {
        heading: '3. Keep Visual Identity Consistent',
        body:
          'Profile photo, color treatment, and message tone should feel cohesive across channels so visitors instantly recognize your brand.',
      },
    ],
  },
  {
    id: 3,
    title: 'Content That Converts: What To Post To Stay Top Of Mind',
    excerpt:
      'Learn a weekly content cadence that balances authority, authenticity, and audience engagement without burnout.',
    category: 'Strategy',
    readTime: '5 min read',
    publishedAt: 'Mar 20, 2026',
    author: 'Growth Lab',
    slug: 'content-that-converts',
    coverAccent: 'from-emerald-100 via-teal-100 to-cyan-100',
    content: [
      {
        heading: '1. Choose Three Repeatable Content Pillars',
        body:
          'Build your posting around three themes you can sustain over time, such as insight, proof, and personal perspective.',
      },
      {
        heading: '2. Write For Clarity, Not Volume',
        body:
          'Concise writing with one clear takeaway performs better than long posts that try to cover too many ideas at once.',
      },
      {
        heading: '3. Close Every Post With A Next Step',
        body:
          'A simple question, invitation, or CTA helps convert attention into conversation and stronger relationships.',
      },
    ],
  },
  {
    id: 4,
    title: 'Designing A Profile That Feels Premium Without Feeling Corporate',
    excerpt:
      'Small design choices that make your profile feel polished, modern, and still deeply personal.',
    category: 'Design',
    readTime: '7 min read',
    publishedAt: 'Mar 14, 2026',
    author: 'Product Team',
    slug: 'premium-profile-design',
    coverAccent: 'from-rose-100 via-pink-100 to-orange-100',
    content: [
      {
        heading: '1. Use Visual Hierarchy Deliberately',
        body:
          'Emphasize name, title, and value proposition first. Supporting details should be easier to scan but less visually dominant.',
      },
      {
        heading: '2. Balance White Space And Density',
        body:
          'A premium feel often comes from intentional spacing. Give key blocks room to breathe and avoid crowded sections.',
      },
      {
        heading: '3. Keep Motion Subtle And Purposeful',
        body:
          'Use transitions to support readability and flow. Avoid decorative movement that distracts from your message.',
      },
    ],
  },
  {
    id: 5,
    title: 'Why Your Organization Story Matters More Than Your Job Title',
    excerpt:
      'Your company context can instantly improve credibility. Here is how to communicate it effectively.',
    category: 'Career',
    readTime: '4 min read',
    publishedAt: 'Mar 9, 2026',
    author: 'Career Desk',
    slug: 'organization-story-matters',
    coverAccent: 'from-violet-100 via-fuchsia-100 to-pink-100',
    content: [
      {
        heading: '1. Explain The Mission, Not Just The Brand Name',
        body:
          'Readers trust context. A short mission statement often creates stronger credibility than title alone.',
      },
      {
        heading: '2. Connect Your Role To Real Outcomes',
        body:
          'Show how your responsibilities drive customer or business outcomes. This creates practical relevance.',
      },
      {
        heading: '3. Make Your Story Easy To Repeat',
        body:
          'If someone can summarize your organization and role in one sentence, your profile is doing its job.',
      },
    ],
  },
  {
    id: 6,
    title: 'Profile Photos That Build Trust: Do This Before Your Next Upload',
    excerpt:
      'A quick prep guide for choosing a profile image that boosts confidence and first impressions.',
    category: 'Photography',
    readTime: '5 min read',
    publishedAt: 'Mar 3, 2026',
    author: 'Studio Team',
    slug: 'profile-photos-build-trust',
    coverAccent: 'from-lime-100 via-green-100 to-emerald-100',
    content: [
      {
        heading: '1. Prioritize Lighting And Eye Contact',
        body:
          'Natural light and direct eye contact create immediate warmth and confidence in profile images.',
      },
      {
        heading: '2. Match Styling To Your Professional Context',
        body:
          'Your wardrobe and backdrop should align with your audience expectations while still feeling authentic.',
      },
      {
        heading: '3. Keep The Crop Clean And Consistent',
        body:
          'A stable crop style across platforms strengthens recognition and avoids visual mismatch.',
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return DUMMY_BLOGS.find((blog) => blog.slug === slug) || null;
}

export function getRelatedBlogs(slug, limit = 3) {
  return DUMMY_BLOGS.filter((blog) => blog.slug !== slug).slice(0, limit);
}
