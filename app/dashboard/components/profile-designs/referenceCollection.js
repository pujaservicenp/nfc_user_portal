const makeDesign = (id, name, description, gradient, cardBg, accentColor) => ({
  id, name, description, layout: id,
  sample: { name: "Alex Morgan", title: "Creative Director", company: "Studio", image: "" },
  preview: { cardBg, cardBorder: "border-white/30", accentColor, titleColor: id === "coral-bloom" ? "text-slate-700" : "text-slate-200", bgGradient: gradient, buttonText: "Save Contact", buttonStyle: "gradient-primary" },
});

export const REFERENCE_COLLECTION = [
  makeDesign("cosmic-purple", "Cosmic Purple", "A dark violet profile with a luminous purple and pink glow.", "from-[#28178d] via-[#150e36] to-[#d437d9]", "bg-[#100b26]", "text-purple-300"),
  makeDesign("coral-bloom", "Coral Bloom", "Soft blush tones with warm coral and pink accents.", "from-[#fff3ec] via-[#ffb6b4] to-[#f34e8e]", "bg-[#fff1ef]", "text-rose-600"),
  makeDesign("mountain-blue", "Mountain Blue", "A cool mountain silhouette and deep blue landscape.", "from-[#a7c8e5] via-[#345f8e] to-[#08172d]", "bg-[#102745]", "text-sky-300"),
  makeDesign("lavender-garden", "Lavender Garden", "A soft lavender profile with translucent botanical accents.", "from-[#e8daef] via-[#9e96b8] to-[#5c8267]", "bg-[#9993b0]", "text-white"),
  makeDesign("teal-pulse", "Teal Pulse", "A dramatic dark profile with glowing aqua accents.", "from-[#02e4d3] via-[#005660] to-[#00151d]", "bg-[#002b32]", "text-teal-300"),
];
