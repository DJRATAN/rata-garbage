import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import {
    NAV_LINKS,
    LEGAL_LINKS,
    CONTACT_INFO,
    OPENING_HOURS
} from "@/lib/menu-data";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-black text-zinc-300 w-full pt-16 font-sans">
            <div className="container mx-auto px-6 lg:px-12">

                {/* Top: Centered Logo */}
                <div className="flex justify-center mb-16">
                    {/* Logo Replacement: Using CSS text representation again for consistency */}
                    <div className="relative flex flex-col items-center">
                        <Image src={'/RATA GARBAGE.png'} alt="RATA GARBAGE" width={202} height={202} />

                    </div>
                </div>

                {/* Middle: 3 Columns Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-16">

                    {/* Column 1: Navigation & Legal */}
                    <div className="flex flex-col space-y-8">
                        {/* Main Nav */}
                        <div>
                            <h3 className="text-[#218e5a] text-lg font-medium mb-4">Home</h3>
                            <ul className="space-y-3">
                                {NAV_LINKS.slice(1).map((link) => ( // Skipping 'Home' since it's the header
                                    <li key={link.label}>
                                        <Link href={link.href} className="hover:text-[#218e5a] transition-colors text-white text-sm font-medium">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal Links */}
                        <ul className="space-y-2 mt-4">
                            {LEGAL_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="hover:text-[#218e5a] transition-colors text-zinc-400 text-sm">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Info */}
                    <div>
                        <h3 className="text-[#218e5a] text-lg font-medium mb-6">Info</h3>
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                                <span className="text-white font-bold w-16">Phone:</span>
                                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-[#218e5a] transition-colors">
                                    {CONTACT_INFO.phone}
                                </a>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                                <span className="text-white font-bold w-16">Email:</span>
                                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#218e5a] transition-colors">
                                    {CONTACT_INFO.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Hours & Social */}
                    <div>
                        <h3 className="text-[#218e5a] text-lg font-medium mb-6">Opening Hours</h3>
                        <div className="space-y-4 text-sm text-white">
                            {OPENING_HOURS.map((item) => (
                                <div key={item.day} className="flex justify-between max-w-[250px]">
                                    <span className="font-bold">{item.day}:</span>
                                    <span className="text-zinc-300">{item.time}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <h3 className="text-[#218e5a] text-lg font-medium mb-4">Social</h3>
                            <div className="flex gap-4">
                                <a href={CONTACT_INFO.socials.facebook} className="text-white hover:text-[#218e5a] transition-colors">
                                    <Facebook className="w-6 h-6" fill="currentColor" strokeWidth={0} />
                                </a>
                                <a href={CONTACT_INFO.socials.instagram} className="text-white hover:text-[#218e5a] transition-colors">
                                    <Instagram className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Service Area Text */}
                <div className="text-center pb-12">
                    <p className="text-white font-semibold text-sm md:text-base">
                        Serving New Haven County, Fairfield County, Middlesex County and Lower Hartford County
                    </p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-[#218e5a] py-6 text-center text-white text-sm md:text-base font-medium">
                <p>
                    &copy; 2024-2025 by Rata Garbage LLC. Designed and Built by <span className="underline italic cursor-pointer"><Link href={'https://www.technoml.in/'}>TechnoML</Link></span>
                </p>
            </div>
        </footer>
    );
}