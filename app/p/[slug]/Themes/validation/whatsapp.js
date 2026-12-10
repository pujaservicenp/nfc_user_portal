// Previously this module normalized phone numbers by stripping non-digits.
// Per request, normalization is commented out so themes use the provided number as-is.
const normalizeWhatsAppPhone = (value) => {
  // const raw = String(value || "").trim();
  // if (!raw) return null;
  // const digits = raw.replace(/\D/g, "");
  // if (!digits) return null;
  // return digits;
  return value;
};

export const buildWhatsAppHref = (value, message) => {
  // Use the raw value provided by the theme/component without modification.
  const phone = String(normalizeWhatsAppPhone(value) || "").trim();
  if (!phone) return null;

  if (!message) {
    return `https://wa.me/${phone}`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};