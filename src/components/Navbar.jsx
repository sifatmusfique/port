"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Ripple from "./Ripple";

const Navbar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const lastScrollY = React.useRef(0);

    React.useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;

                    if (currentScrollY > 0) {
                        setIsScrolled(true);
                    } else {
                        setIsScrolled(false);
                    }

                    if (currentScrollY < 10) {
                        setIsVisible(true);
                        lastScrollY.current = currentScrollY;
                        ticking = false;
                        return;
                    }

                    if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
                        setIsVisible(false);
                        setIsOpen(false);
                    } else if (currentScrollY < lastScrollY.current) {
                        setIsVisible(true);
                    }

                    lastScrollY.current = currentScrollY;
                    ticking = false;
                });

                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { title: "Home", href: "/" },
        { title: "About", href: "/about" },
        { title: "Skills", href: "/#skills" },
        { title: "Portfolio", href: "/portfolio" },
        { title: "Press", href: "/press" },
        { title: "Contact", href: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
                isVisible ? "translate-y-0" : "-translate-y-full"
            } ${isScrolled ? "pt-3 px-4" : "pt-0 px-0"}`}
            style={{ willChange: "transform" }}
        >
            <div
                className={`mx-auto flex items-center justify-between transition-all duration-300 ${
                    isScrolled
                        ? "max-w-5xl px-5 sm:px-6 h-[58px] rounded-full glass-nav"
                        : "max-w-7xl px-6 h-[72px] bg-transparent"
                }`}
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent transform hover:scale-105 transition-transform duration-300"
                >
                    Sifat Musfique
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1.5">
                    {navLinks.map((link, index) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={index}
                                href={link.href}
                                className={`px-3 py-1.5 rounded-full text-sm font-medium tracking-wide transition-all ${
                                    isActive
                                        ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/25"
                                        : "text-gray-300 hover:text-white hover:bg-white/5 border border-transparent"
                                }`}
                            >
                                {link.title}
                            </Link>
                        );
                    })}
                    <Link
                        href="/contact"
                        className="ml-2 px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/40 text-cyan-200 hover:from-cyan-500/35 hover:to-violet-500/35 hover:text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all text-sm font-semibold"
                    >
                        Hire Me
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5 relative z-50 group overflow-hidden rounded-md"
                    aria-label="Toggle Menu"
                >
                    <span
                        className={`w-7 h-[2px] bg-gray-300 rounded-full transition-all duration-300 ease-in-out ${
                            isOpen ? "rotate-45 translate-y-2 bg-cyan-400" : "group-hover:bg-cyan-400"
                        }`}
                    />
                    <span
                        className={`w-5 h-[2px] bg-gray-300 rounded-full transition-all duration-300 ease-in-out ml-auto ${
                            isOpen ? "opacity-0 w-0" : "opacity-100 group-hover:bg-cyan-400"
                        }`}
                    />
                    <span
                        className={`w-7 h-[2px] bg-gray-300 rounded-full transition-all duration-300 ease-in-out ${
                            isOpen ? "-rotate-45 -translate-y-2 bg-cyan-400" : "group-hover:bg-cyan-400"
                        }`}
                    />
                    <Ripple />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden mt-2 mx-auto max-w-5xl rounded-2xl bg-[#070518]/95 backdrop-blur-xl form-container overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                        ? "max-h-screen py-5 border border-white/10 opacity-100 shadow-2xl"
                        : "max-h-0 py-0 border-none opacity-0 pointer-events-none"
                }`}
            >
                <div className="flex flex-col gap-2 px-4">
                    {navLinks.map((link, index) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={index}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                                    isActive
                                        ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/25"
                                        : "text-gray-300 hover:text-white hover:bg-white/5"
                                }`}
                            >
                                {link.title}
                            </Link>
                        );
                    })}
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/25 to-violet-500/25 border border-cyan-400/40 text-cyan-200 text-center font-semibold"
                    >
                        Hire Me
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
