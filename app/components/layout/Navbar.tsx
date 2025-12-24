"use client";

import Link from "next/link";
import { Phone, ShoppingBag, User, Facebook, Instagram, Chrome } from "lucide-react";
import { NAV_LINKS, CONTACT_INFO } from "@/lib/menu-data";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Navbar() {
  return (
    <nav className="w-full bg-black text-white py-4 border-b border-zinc-800">
      <div className="container mx-auto flex items-center justify-between px-4">
        
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center  ">
            {/* Replace with your actual Logo Image */}
            <div className="relative   w-auto">
                <Image src={'/RATA GARBAGE.png'} alt="RATA GARBAGE" width={102} height={102} />
            </div>
          </Link>
        </div>

        {/* Navigation Links (Data from Lib) */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-300">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.label} 
              href={link.href}
              className="hover:text-[#218e5a] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Social Icons */}
          <div className="hidden xl:flex items-center gap-3 text-white">
            <Facebook className="w-4 h-4 hover:text-[#218e5a] cursor-pointer" />
            <Instagram className="w-4 h-4 hover:text-[#218e5a] cursor-pointer" />
            <Chrome className="w-4 h-4 hover:text-[#218e5a] cursor-pointer" />
          </div>

          {/* Phone Button */}
          <Button 
            className="bg-[#218e5a] hover:bg-[#d94100] text-white font-bold rounded-none px-6"
          >
            {CONTACT_INFO.phone}
          </Button>

          {/* Cart Icon */}
          <div className="relative cursor-pointer">
            <ShoppingBag className="w-6 h-6 text-[#218e5a]" />
            <span className="absolute -top-1 -right-1 bg-zinc-800 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </div>

          {/* Login */}
          <Link href="/login" className="flex items-center gap-2 text-[#218e5a] font-semibold hover:text-white transition-colors">
            <div className="bg-[#218e5a] rounded-full p-1 text-black">
                <User className="w-4 h-4" />
            </div>
            Log In
          </Link>
        </div>
      </div>
    </nav>
  );
}