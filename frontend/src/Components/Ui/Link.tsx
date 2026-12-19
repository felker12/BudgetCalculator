import type { AnchorHTMLAttributes } from "react";

function Link({
  href,
  children,
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={`text-blue-600 hover:text-blue-800 hover:underline font-medium transition-colors ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export default Link;
