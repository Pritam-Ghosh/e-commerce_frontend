
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useSelector } from "react-redux";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Categories", href: "/categories", dropdown: true },
    { name: "Deals", href: "/deals" },
    { name: "About", href: "/about" },
  ];

  // Cart count from Redux
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Authentication state
  const isLoggedIn = useSelector(
    (state) => state.user.isLoggedIn
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <ShoppingBag
            size={29}
            strokeWidth={2.5}
            className="text-blue-600"
          />
          <span className="text-xl font-extrabold tracking-tight text-gray-950 sm:text-2xl">
            ShopSphere
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-1 text-sm font-semibold text-gray-700 transition hover:text-blue-600"
            >
              {link.name}
              {link.dropdown && <ChevronDown size={14} />}
            </Link>
          ))}
        </nav>

        {/* Desktop Search */}
        <div className="hidden h-10 max-w-[290px] flex-1 items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 md:flex">
          <Search size={19} className="shrink-0 text-gray-600" />
          <input
            type="search"
            placeholder="Search for products..."
            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="text-gray-800 transition hover:text-blue-600"
          >
            <Heart size={22} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative text-gray-800 transition hover:text-blue-600"
          >
            <ShoppingCart size={23} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            href={isLoggedIn ? "/profile" : "/login"}
            aria-label="My account"
            className="hidden text-gray-800 transition hover:text-blue-600 sm:block"
          >
            <UserRound size={22} />
          </Link>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-gray-800 lg:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 md:hidden">
        <div className="flex h-10 items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4">
          <Search size={18} className="text-gray-500" />
          <input
            type="search"
            placeholder="Search for products..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-5 py-3 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-[1400px] flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-gray-100 py-3 text-sm font-semibold text-gray-700 transition hover:text-blue-600 last:border-0"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={16} />}
              </Link>
            ))}

            <Link
              href={isLoggedIn ? "/profile" : "/login"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 py-3 text-sm font-semibold text-gray-700 hover:text-blue-600 sm:hidden"
            >
              <UserRound size={19} />
              My Account
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
