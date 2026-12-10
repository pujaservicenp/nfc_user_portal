export const endpoints = {
  // Profile
  profile: "profile-view",
  profileBySlug: (slug) => `profile/${slug}`,
  profileByUserId: (id) => `profile`,
  profileById: (id) => `users/${id}`,
  profileLogs: (profileId) => `profiles/${profileId}/logs`,
  profileMetrics: (profileId) => `profiles/${profileId}/metrics`,
  profileAnalytics: (profileId) => `profiles/${profileId}/analytics/dashboard`,
  // publicProfile: (id) => `profile/${id}`,
  publicProfile: (id) => `${id}`,

  changeUsername: "profile/change-username",

  // Auth
  logout: "logout",
  changePassword: "change-password",

  // Social Media
  socialMedia: "social-media",
  socialMediaActive: "social-media/active",
  socialMediaById: (id) => `social-media/${id}`,

  // Phone numbers
  phones: "profile/phones",
  phoneById: (id) => `profile/phones/${id}`,

  // Ecosystem Nodes
  ecosystemNodes: "ecosystem-nodes",
  ecosystemNodeById: (id) => `ecosystem-nodes/${id}`,

  // Settings
  settings: "settings",

  // Aesthetics
  aesthetics: "aesthetic-configurations",
  aestheticsActive: "aesthetic-configurations/active",
  themes: "themes",
  themeById: (id) => `themes/${id}`,

  // Availability (Appointments)
  availability: "availability",
  availabilityById: (id) => `availability/${id}`,
  availabilityByUserId: (userId) => `availability?user_id=${userId}`,

  // Booking
  booking: (id) => `booking-availability/${id}`,
  bookings: process.env.NEXT_PUBLIC_BOOKINGS_URL || "bookings",
  bookingStatus: (id) => `bookings/${id}/status`,

  // Website (public landing page)
  websiteHero: "website/hero-section",
  websiteFeatures: "website/features",
  websiteHowItWorks: "website/how-it-works",
  websitePricingPlans: "website/pricing-plans",
  websiteSiteSettings: "website/site-settings",
  websitePrivacyPolicy: "website/privacy-policy",
  websiteTermsAndConditions: "website/terms-and-conditions",
  websiteContact: "website/contact",
  websiteBlogs: "website/blogs",
  websiteBlogBySlug: (slug) => `website/blogs/${slug}`,
};
