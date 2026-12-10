import React from "react";

const ActionTile = ({
  icon: Icon,
  href,
  disabled,
  label,
  wrapperClassName = "flex flex-col items-center gap-1",
  linkClassName = "",
  iconClassName = "h-4 w-4",
  labelClassName = "text-[10px] leading-none font-medium",
}) => (
  <div className={wrapperClassName}>
    <a
      href={disabled ? undefined : href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClassName} ${disabled ? "pointer-events-none opacity-40" : ""}`.trim()}
    >
      <Icon className={iconClassName} />
    </a>
    <span className={labelClassName}>{label}</span>
  </div>
);

export default ActionTile;