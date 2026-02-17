"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  function isActive(path: string): boolean {
    return pathname === path;
  }

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Modern Podcast home">
        <svg
          width="28"
          height="28"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#121319" stroke="#23252b" />
          <circle cx="32" cy="32" r="18" fill="url(#g)" />
          <rect x="28" y="20" width="8" height="24" rx="4" fill="#0e0f12" />
          <circle cx="32" cy="48" r="3" fill="#0e0f12" />
        </svg>
        <span>Modern Podcast</span>
      </Link>
      <nav aria-label="Primary navigation">
        <ul>
          <li>
            <Link href="/episodes" aria-current={isActive("/episodes") ? "page" : undefined}>
              Episodes
            </Link>
          </li>
          <li>
            <Link href="/about" aria-current={isActive("/about") ? "page" : undefined}>
              About
            </Link>
          </li>
          <li>
            <Link href="/faq" aria-current={isActive("/faq") ? "page" : undefined}>
              FAQ
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
