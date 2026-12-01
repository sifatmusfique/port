"use client";

import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaChessKnight, FaWikipediaW, FaArrowUp } from "react-icons/fa";

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="border-t border-white/10 bg-[#030014]/70 backdrop-blur-xl relative z-10 text-gray-400">
            <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Brand */}
                <div className="text-center md:text-left">
                    <Link
                        href="/"
                        className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent"
                    >
                        Sifat Musfique
                    </Link>
                    <p className="text-xs text-gray-400 mt-1">
                        Software Developer &amp; CS Researcher
                    </p>
                </div>

                {/* Quick Links */}
                <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
                    <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
                    <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
                    <Link href="/portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</Link>
                    <Link href="/press" className="hover:text-cyan-400 transition-colors">Press</Link>
                    <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
                    <Link href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
                </div>

                {/* Socials & Back to Top */}
                <div className="flex items-center gap-2.5">
                    {[
                        { icon: <FaGithub size={15} />, href: "https://github.com/sifatmusfique", label: "GitHub" },
                        { icon: <FaLinkedin size={15} />, href: "https://linkedin.com/in/sifatmusfique-dev", label: "LinkedIn" },
                        { icon: <FaWikipediaW size={15} />, href: "https://wikialpha.co/wiki/Sifat_Musfique", label: "WikiAlpha" },
                        { icon: <FaChessKnight size={15} />, href: "https://ratings.fide.com/profile/315105339", label: "FIDE Profile" },
                    ].map((s, idx) => (
                        <a
                            key={idx}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:text-cyan-300 flex items-center justify-center transition-all"
                        >
                            {s.icon}
                        </a>
                    ))}
                    <button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        className="ml-1 px-3 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                        <FaArrowUp size={11} className="text-cyan-400" />
                        <span>Top</span>
                    </button>
                </div>
            </div>

            <div className="border-t border-white/5 py-4 text-center text-xs text-gray-500">
                &copy; {new Date().getFullYear()} Sifat Musfique. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
