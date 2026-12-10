export const DUMMY_PROFILE = {
  id: "demo",
  name: "Sarah Anderson",
  executive_title: "Product Designer",
  organization: "Creative Studios Inc.",
  address: "San Francisco, California, USA",
  professional_narrative: "Passionate about creating beautiful and functional digital experiences. Specialized in UI/UX design with 8+ years of industry experience.",
  phone_number: "+1 (555) 123-4567",
  email: "sarah.anderson@creativestudios.com",
  profile_image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  profile_design_id: "modern",
  ecosystem_nodes: [
    { id: 1, is_active: true, url: "www.dribbble.com/sarahdesigns", social_media: { icon: "fab fa-dribbble", name: "Dribbble" } },
    { id: 2, is_active: true, url: "www.behance.net/sarahdesigns", social_media: { icon: "fab fa-behance", name: "Behance" } },
    { id: 3, is_active: true, url: "www.github.com/sarahdesigns", social_media: { icon: "fab fa-github", name: "GitHub" } },
    { id: 4, is_active: true, url: "www.linkedin.com/in/sarahdesigns", social_media: { icon: "fab fa-linkedin", name: "LinkedIn" } },
  ],
};

// Alternative dummy profiles for testing different designs
export const DUMMY_PROFILES = {
  modern: { ...DUMMY_PROFILE, profile_design_id: "modern" },
  elegant: { ...DUMMY_PROFILE, profile_design_id: "elegant", name: "James Mitchell", executive_title: "Executive Director", organization: "Luxury Ventures" },
  vibrant: { ...DUMMY_PROFILE, profile_design_id: "vibrant", name: "Alex Chen", executive_title: "Creative Lead", organization: "Digital Agency Co." },
  gradient: { ...DUMMY_PROFILE, profile_design_id: "gradient", name: "Emma Rodriguez", executive_title: "Brand Strategist", organization: "Modern Design Studio" },
  corporate: { ...DUMMY_PROFILE, profile_design_id: "corporate", name: "Michael Johnson", executive_title: "Senior Manager", organization: "Enterprise Solutions Inc." },
  sunset: { ...DUMMY_PROFILE, profile_design_id: "sunset", name: "Sophie Laurent", executive_title: "Creative Director", organization: "Warm Creative Group" },
  ocean: { ...DUMMY_PROFILE, profile_design_id: "ocean", name: "Lucas Silva", executive_title: "UX Architect", organization: "Tech Innovation Labs" },
  forest: { ...DUMMY_PROFILE, profile_design_id: "forest", name: "Nina Patel", executive_title: "Sustainability Lead", organization: "Green Future Technologies" },
};
