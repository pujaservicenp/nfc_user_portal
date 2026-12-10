import React from "react";
import { Globe } from "lucide-react";

const SocialIcon = ({
  icon,
  name,
  className = "h-4 w-4",
  iconTextClassName = "",
  fallbackClassName = "",
}) => {
  if (!icon) {
    return <Globe className={`${className} ${fallbackClassName}`.trim()} />;
  }

  const isFaClass =
    icon.startsWith("fa-") ||
    icon.startsWith("fab ") ||
    icon.startsWith("fas ") ||
    icon.startsWith("far ");

  if (isFaClass) {
    return <i className={`${icon} ${iconTextClassName}`.trim()} aria-hidden="true" />;
  }

  const isImageSrc =
    /^(https?:)?\/\//i.test(icon) ||
    icon.startsWith("/") ||
    icon.startsWith("data:");

  if (isImageSrc) {
    return <img src={icon} alt={name} className={className} />;
  }

  return <Globe className={`${className} ${fallbackClassName}`.trim()} />;
};

export default SocialIcon;