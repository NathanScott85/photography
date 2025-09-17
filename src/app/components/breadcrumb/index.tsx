import Link from "next/link";
import React from "react";

interface Crumb {
  label: string;
  href?: string; // if absent, treated as current page
}

interface BreadcrumbProps {
  items: Crumb[];
  className?: string;
  separator?: React.ReactNode;
  center?: boolean;
  invert?: boolean; // white / inverted color scheme for dark or photo backgrounds
}

export default function Breadcrumb({ items, className = "", separator = "/", center = true, invert = false }: BreadcrumbProps) {
  const baseText = `${invert ? 'text-white/80' : 'text-gray-500'} font-display`;
  const activeText = `${invert ? 'text-white font-semibold' : 'text-gray-700 font-medium'} font-display`;
  const linkHover = `${invert ? 'hover:text-indigo-300' : 'hover:text-indigo-600'} font-display`;
  return (
    <nav aria-label="Breadcrumb" className={`text-sm mb-6 ${baseText} ${center ? 'flex justify-center' : ''} ${className}`.trim()}>
      <ol className={`flex gap-2 ${center ? 'justify-center' : ''}`}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={idx}>
              <li>
                {isLast || !item.href ? (
                  <span className={activeText} aria-current={isLast ? 'page' : undefined}>{item.label}</span>
                ) : (
                  <Link className={linkHover} href={item.href}>{item.label}</Link>
                )}
              </li>
              {!isLast && <li aria-hidden="true">{separator}</li>}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
