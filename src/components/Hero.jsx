"use client";

import React from "react";
import { FaGithub, FaLinkedin, FaChessKnight, FaWikipediaW, FaArrowRight } from "react-icons/fa";
import SkillsHeroVisual from "./SkillsHeroVisual";

const phrases = [
    "Computer Science & Engg. Student",
    "Systems & Infrastructure Builder",
    "AI & FaaS Researcher"
];

const Hero = () => {
    const [text, setText] = React.useState(phrases[0]);
    const [isDeleting, setIsDeleting] = React.useState(true); // Start by deleting to keep initial text visible longer
    const [loopNum, setLoopNum] = React.useState(0);
    const [typingSpeed, setTypingSpeed] = React.useState(3000); // Extended initial pause

    React.useEffect(() => {
        const i = loopNum % phrases.length;
        const fullText = phrases[i];
        let pauseTimer = null;

        const handleType = () => {
            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            // Faster typing, slower deleting
            setTypingSpeed(isDeleting ? 30 : 50);

            if (!isDeleting && text === fullText) {
                pauseTimer = setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && text === "") {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => {
            clearTimeout(timer);
            if (pauseTimer) clearTimeout(pauseTimer);
        };
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section id="home" className="min-h-[auto] md:min-h-screen flex items-center justify-center pt-24 pb-8 md:pt-20 md:pb-0 relative overflow-hidden border-none outline-none">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Content */}
                <div className="text-left space-y-6 z-10 animate-fade-right">
                    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.18)] bg-cyan-950/30 backdrop-blur-xl hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all cursor-default group">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span className="text-cyan-200 text-[13px] font-semibold tracking-wide flex items-center gap-1.5">
                            Available for Novel Projects &amp; Research
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        Software Developer &amp; <br />
                        <span className="bg-gradient-to-r from-cyan-300 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent animate-gradient-x bg-300% drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]">
                            Researcher
                        </span>
                    </h1>

                    <div className="md:text-xl text-gray-300 max-w-lg leading-relaxed w-full">
                        <div className="h-[3em] sm:h-[1.5em] mb-2 w-full">
                            <span className="text-white font-semibold text-lg bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent inline-block">
                                {text}
                            </span>
                            <span className="animate-pulse text-cyan-400 text-lg ml-[2px] font-bold">|</span>
                        </div>
                        <p className="block">I architect scalable computational infrastructures and craft intuitive user experiences using modern technologies.</p>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2 mb-8 w-full">
                        {["Rust", "C++17", "TypeScript", "Kotlin", "Next.js"].map((tech, index) => (
                            <span
                                key={index}
                                className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs font-mono text-gray-300 hover:border-cyan-400/50 hover:text-cyan-200 transition-all cursor-default"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <a
                            href="#portfolio"
                            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-semibold shadow-[0_0_25px_rgba(6,182,212,0.3)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] hover:-translate-y-0.5 transition-all group flex items-center justify-center gap-2.5"
                        >
                            <span>Explore Projects</span>
                            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3.5 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/15 text-gray-200 font-semibold hover:border-fuchsia-400/60 hover:bg-fuchsia-500/10 hover:text-white hover:-translate-y-0.5 transition-all group flex items-center justify-center gap-2.5"
                        >
                            <span>Contact Me</span>
                            <FaLinkedin className="text-fuchsia-400 group-hover:text-white transition-colors" />
                        </a>
                    </div>

                    {/* Socials */}
                    <div className="flex items-center gap-3.5 pt-4">
                        {[
                            { icon: <FaGithub />, href: "https://github.com/sifatmusfique" },
                            { icon: <FaLinkedin />, href: "https://linkedin.com/in/sifatmusfique-dev" },
                            { icon: <FaWikipediaW />, href: "https://wikialpha.co/wiki/Sifat_Musfique" },
                            { icon: <FaChessKnight />, href: "https://ratings.fide.com/profile/315105339", rel: "me" }
                        ].map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                rel={social.rel}
                                target="_blank"
                                aria-label={`Connect on ${social.href.split('://')[1].split('/')[0]}`}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] text-gray-400 hover:text-white transition-all hover:-translate-y-1"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Content - Tech Stack Visualization */}
                <div className="relative hidden md:flex justify-center items-center animate-fade-left">
                    <SkillsHeroVisual />
                </div>
            </div>
        </section>
    );
};

export default Hero;
