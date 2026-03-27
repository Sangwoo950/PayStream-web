"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBox, FaCreditCard, FaFire, FaHome, FaSearch, FaShieldAlt, FaUser } from "react-icons/fa";

const navItems = [
  { href: "/", label: "홈", icon: FaHome },
  { href: "/products", label: "상품", icon: FaBox },
  { href: "/payment", label: "결제", icon: FaCreditCard },
  { href: "/user", label: "사용자", icon: FaUser },
  { href: "/admin", label: "관리자", icon: FaShieldAlt },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center text-2xl font-bold text-blue-600">
              <FaFire className="mr-1" /> Paystream
            </Link>
            <div className="hidden space-x-2 md:flex">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`nav-btn rounded-lg px-4 py-2 transition-all hover:-translate-y-0.5 ${
                      active
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <Icon className="inline" /> {label}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="wireframe-box flex items-center rounded-lg px-4 py-2">
              <span className="wireframe-label">검색 바</span>
              <FaSearch className="mr-2 mt-4 text-gray-400" />
              <input
                type="text"
                placeholder="핫딜 상품 검색..."
                className="w-48 bg-transparent outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
