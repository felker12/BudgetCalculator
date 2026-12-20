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
      className={`text-slate-500 hover:text-slate-300 hover:underline font-medium transition-colors ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export default Link;
