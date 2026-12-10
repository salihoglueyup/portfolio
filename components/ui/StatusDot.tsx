import React from "react";

interface StatusDotProps {
  status?: "operational" | "passing" | "degraded" | "warning";
  className?: string;
  size?: "sm" | "md";
}

export const StatusDot: React.FC<StatusDotProps> = ({
  status = "operational",
  className = "",
  size = "md",
}) => {
  const isHealthy = status === "operational" || status === "passing";
  const sizeClasses = size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5";
  const pingSize = size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5";

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {isHealthy && (
        <span
          className={`absolute inline-flex ${pingSize} rounded-full bg-emerald-400 opacity-75 animate-ping`}
        />
      )}
      <span
        className={`relative inline-flex ${sizeClasses} rounded-full ${
          isHealthy
            ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
            : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
        }`}
      />
    </span>
  );
};
