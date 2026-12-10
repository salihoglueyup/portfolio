import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: "blue" | "indigo" | "emerald" | "none";
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hoverGlow = "none",
  onClick,
}) => {
  const glowStyles = {
    blue: "hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10",
    indigo: "hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10",
    emerald: "hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10",
    none: "hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50",
  };

  return (
    <div
      onClick={onClick}
      className={`relative bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7 shadow-xs transition-all duration-300 ${glowStyles[hoverGlow]} ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
