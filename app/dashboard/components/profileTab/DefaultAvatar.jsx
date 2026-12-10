import { User } from "lucide-react";

export const DefaultAvatar = ({ className = "h-full w-full" }) => (
  <div className={`${className} bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center`}>
    <User className="w-1/3 h-1/3 text-blue-600/70" strokeWidth={1.5} />
  </div>
);
