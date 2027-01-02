"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_LOGO } from "@/lib/images";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/enrol", label: "Enrol Now" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <Link className="logo-area" href="/" aria-label="MathWise home">
        <Image src={SITE_LOGO} alt="" width={40} height={26} />
        <span className="logo-text">MathWise</span>
      </Link>
      <ul className="nav-links">
        {NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={pathname === item.href ? "active" : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
