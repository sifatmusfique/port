"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaReact,
    FaNodeJs,
    FaCode,
    FaAward,
    FaChevronDown,
    FaChevronUp,
    FaArrowRight,
    FaGithub,
    FaExternalLinkAlt,
    FaTerminal,
    FaCopy,
    FaCheck,
    FaStar,
} from "react-icons/fa";
import {
    SiPostgresql,
    SiTailwindcss,
    SiNextdotjs,
    SiTypescript,
    SiPython,
    SiPhp,
    SiSqlite,
    SiRust,
    SiCplusplus,
    SiKotlin,
} from "react-icons/si";
import { projects } from "@/data/projects";
import ProjectSpotlightCard from "./ProjectSpotlightCard";
import TechBadge from "./TechBadge";
import Ripple from "./Ripple";
import AOS from "aos";
import "aos/dist/aos.css";

const categories = ["All", "Systems & Backend", "Security & Automation", "Full Stack", "Frontend"];

const Showcase = ({ defaultShowAll = false }) => {
    const [activeTab, setActiveTab] = useState("projects");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showAllProjects, setShowAllProjects] = useState(defaultShowAll);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [featuredCopied, setFeaturedCopied] = useState(false);

    const handleTabChange = (tabId) => {
        if (activeTab === tabId) return;
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveTab(tabId);
            setIsTransitioning(false);
        }, 100);
    };

    React.useEffect(() => {
        if (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches) {
            return;
        }
        const timer = setTimeout(() => {
            AOS.refresh();
        }, 300);
        return () => clearTimeout(timer);
    }, [activeTab, showAllProjects, selectedCategory]);

    const tabs = [
        { id: "projects", label: "Featured Projects", icon: <FaCode /> },
        { id: "certificates", label: "Certificates", icon: <FaAward /> },
        { id: "tech", label: "Tech Stack", icon: <FaReact /> },
    ];

    const filteredProjects = selectedCategory === "All"
        ? projects
        : projects.filter((p) => p.category === selectedCategory);

    const showFeaturedSpotlight = selectedCategory === "All" && filteredProjects.length > 0;
    const featuredProject = showFeaturedSpotlight ? filteredProjects[0] : null;
    const remainingProjects = showFeaturedSpotlight ? filteredProjects.slice(1) : filteredProjects;

    const displayedProjects = showAllProjects || selectedCategory !== "All"
        ? remainingProjects
        : remainingProjects.slice(0, 3);

    const handleCopyFeatured = () => {
        if (featuredProject?.command) {
            navigator.clipboard.writeText(featuredProject.command);
            setFeaturedCopied(true);
            setTimeout(() => setFeaturedCopied(false), 2000);
        }
    };

    const certificates = [
        { title: "Full Stack Web Development", issuer: "Udemy", date: "2024", image: "/brain/certificate_fullstack_v2_1768770051034.png" },
        { title: "React Native Specialist", issuer: "Coursera", date: "2023", image: "/brain/certificate_reactnative_v2_1768770068530.png" },
        { title: "Advanced Node.js", issuer: "LinkedIn Learning", date: "2023", image: "/brain/certificate_nodejs_v2_1768770085872.png" },
    ];

    const techStack = [
        { name: "Rust", icon: <SiRust />, color: "text-orange-400", level: "Systems" },
        { name: "C++17", icon: <SiCplusplus />, color: "text-sky-400", level: "Systems" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-sky-400", level: "Expert" },
        { name: "Kotlin", icon: <SiKotlin />, color: "text-violet-400", level: "Mobile" },
        { name: "React 19", icon: <FaReact />, color: "text-cyan-400", level: "Expert" },
        { name: "Next.js 16", icon: <SiNextdotjs />, color: "text-white", level: "Expert" },
        { name: "Node.js", icon: <FaNodeJs />, color: "text-emerald-400", level: "Expert" },
        { name: "SQLite WAL", icon: <SiSqlite />, color: "text-blue-400", level: "Advanced" },
        { name: "PHP 8.2+", icon: <SiPhp />, color: "text-violet-400", level: "Advanced" },
        { name: "Python 3", icon: <SiPython />, color: "text-blue-400", level: "Advanced" },
        { name: "Tailwind 4", icon: <SiTailwindcss />, color: "text-cyan-300", level: "Expert" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-sky-300", level: "Advanced" },
    ];

    return (
        <section id="portfolio" className="py-16 sm:py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-12" data-aos="fade-up">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold mb-3">
                        <FaCode size={11} /> Open Source &amp; Systems
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Engineering <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Showcase</span>
                    </h2>
                </div>

                {/* Primary Section Tabs */}
                <div className="flex justify-center mb-10" data-aos="fade-up" data-aos-delay="100">
                    <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-[#09071a]/80 rounded-2xl md:rounded-full border border-white/10 shadow-2xl">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                aria-label={`Switch to ${tab.label} tab`}
                                className={`px-4 sm:px-8 py-3 rounded-xl md:rounded-full text-sm sm:text-base font-semibold flex items-center gap-2 transition-all duration-300 relative overflow-hidden group ${activeTab === tab.id
                                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 text-white border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                                    }`}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {tab.icon} {tab.label}
                                </span>
                                <Ripple />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className={`min-h-[400px] transition-opacity ${isTransitioning ? "duration-0 opacity-0" : "duration-500 opacity-100 ease-in"}`}>
                    <div key={activeTab} className="w-full">
                        {activeTab === "projects" && (
                            <>
                                {/* Category Filter Pills */}
                                <div className="flex flex-wrap items-center justify-center gap-2 mb-10" data-aos="fade-up" data-aos-delay="150">
                                    {categories.map((cat) => {
                                        const count = cat === "All"
                                            ? projects.length
                                            : projects.filter((p) => p.category === cat).length;
                                        const isActive = selectedCategory === cat;
                                        return (
                                            <button
                                                key={cat}
                                                onClick={() => {
                                                    setSelectedCategory(cat);
                                                    setShowAllProjects(false);
                                                }}
                                                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-2 ${
                                                    isActive
                                                        ? "bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                                                        : "bg-white/5 border border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20"
                                                }`}
                                            >
                                                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />}
                                                <span>{cat}</span>
                                                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                                                    isActive ? "bg-cyan-400/20 text-cyan-200" : "bg-white/10 text-gray-400"
                                                }`}>
                                                    {count}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Featured Project #1 Spotlight Card */}
                                {featuredProject && (
                                    <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-cyan-500/30 bg-[#09071a]/92 shadow-[0_0_40px_rgba(6,182,212,0.12)] grid grid-cols-1 lg:grid-cols-12 mb-8 sm:mb-10 group hover:border-cyan-400/50 transition-colors duration-300 min-w-0">
                                        <div className="lg:col-span-6 min-w-0 p-4 sm:p-6 flex items-center justify-center bg-gradient-to-br from-slate-950/90 via-[#08061c] to-[#050314] border-b lg:border-b-0 lg:border-r border-white/10">
                                            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-950">
                                                <Image
                                                    src={featuredProject.image}
                                                    alt={featuredProject.title}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                                                />
                                            </div>
                                        </div>

                                        <div className="lg:col-span-6 min-w-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5">
                                            <div className="space-y-4 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 text-xs font-semibold">
                                                        <FaStar size={11} className="text-amber-300" />
                                                        Featured #1
                                                    </span>
                                                    {featuredProject.badge && (
                                                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-200 text-xs font-semibold">
                                                            {featuredProject.badge}
                                                        </span>
                                                    )}
                                                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-xs font-mono uppercase tracking-wider">
                                                        {featuredProject.category}
                                                    </span>
                                                </div>

                                                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">
                                                    {featuredProject.title}
                                                </h3>

                                                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                                    {featuredProject.description}
                                                </p>

                                                {featuredProject.metrics && featuredProject.metrics.length > 0 && (
                                                    <div className="grid grid-cols-3 gap-2 sm:gap-2.5 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                                                        {featuredProject.metrics.map((metric, i) => (
                                                            <div key={i} className="text-center min-w-0 px-1">
                                                                <div className="text-[10px] sm:text-[11px] leading-tight text-gray-400 uppercase tracking-normal sm:tracking-wider font-medium">
                                                                    {metric.label}
                                                                </div>
                                                                <div className="text-xs sm:text-sm font-bold text-cyan-300 mt-0.5 truncate">
                                                                    {metric.value}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                <div className="flex flex-wrap gap-1.5">
                                                    {featuredProject.tech.map((t, i) => (
                                                        <TechBadge key={i} name={t} size="sm" />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-4 pt-1 min-w-0">
                                                {featuredProject.command && (
                                                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-black/55 border border-white/10 text-xs text-gray-300 font-mono min-w-0">
                                                        <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
                                                            <FaTerminal className="text-cyan-400 flex-shrink-0 text-[11px]" />
                                                            <span className="truncate text-gray-300 select-all">{featuredProject.command}</span>
                                                        </div>
                                                        <button
                                                            onClick={handleCopyFeatured}
                                                            title="Copy command"
                                                            className="text-gray-400 hover:text-white transition-colors flex-shrink-0 p-1 rounded hover:bg-white/10"
                                                        >
                                                            {featuredCopied ? (
                                                                <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-sans font-semibold">
                                                                    <FaCheck size={11} /> Copied
                                                                </span>
                                                            ) : (
                                                                <FaCopy size={12} />
                                                            )}
                                                        </button>
                                                    </div>
                                                )}

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <Link
                                                        href={`/project/${featuredProject.id}`}
                                                        className="w-full px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-semibold text-sm hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <span>View Case Study</span>
                                                        <FaArrowRight size={12} />
                                                    </Link>
                                                    <a
                                                        href={featuredProject.links.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-gray-200 hover:text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <FaGithub size={15} />
                                                        <span>GitHub Repo</span>
                                                        <FaExternalLinkAlt size={11} />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Projects Grid */}
                                <div id="showcase-projects" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
                                    {displayedProjects.map((project, index) => (
                                        <ProjectSpotlightCard
                                            key={project.id}
                                            project={project}
                                            index={index}
                                        />
                                    ))}
                                </div>

                                {/* Expand/Collapse Button (only shown for "All" when more than 3 remaining) */}
                                {selectedCategory === "All" && remainingProjects.length > 3 && (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => {
                                                if (showAllProjects) {
                                                    const projectsSection = document.getElementById("showcase-projects");
                                                    if (projectsSection) {
                                                        const y = projectsSection.getBoundingClientRect().top + window.scrollY - 100;
                                                        window.scrollTo({ top: y, behavior: 'smooth' });
                                                        setTimeout(() => {
                                                            setShowAllProjects(false);
                                                            window.dispatchEvent(new Event('resize'));
                                                        }, 300);
                                                    }
                                                } else {
                                                    setShowAllProjects(true);
                                                    setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
                                                }
                                            }}
                                            aria-label={showAllProjects ? "Show fewer projects" : "Show all projects"}
                                            className="px-8 py-3 rounded-xl glass-liquid hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] border border-cyan-500/30 transition-all flex items-center gap-2 text-white font-medium group relative overflow-hidden"
                                        >
                                            <span className="relative z-10 flex items-center gap-2">
                                                {showAllProjects ? "Show Fewer" : `View All (${filteredProjects.length}) Projects`}
                                                {showAllProjects ? (
                                                    <FaChevronUp className="group-hover:-translate-y-1 transition-transform text-cyan-400" />
                                                ) : (
                                                    <FaChevronDown className="group-hover:translate-y-1 transition-transform text-cyan-400" />
                                                )}
                                            </span>
                                            <Ripple />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {activeTab === "certificates" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                                {certificates.map((cert, index) => (
                                    <div
                                        key={index}
                                        className="glass-liquid rounded-2xl p-4 transition-colors animate-slide-up border border-white/10 hover:border-purple-500/30 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="h-40 rounded-xl overflow-hidden mb-4 relative w-full">
                                            <Image
                                                src={cert.image}
                                                alt={cert.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover"
                                            />
                                        </div>
                                        <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                                        <p className="text-cyan-400 text-sm">{cert.issuer}</p>
                                        <p className="text-gray-500 text-xs mt-1">{cert.date}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === "tech" && (
                            <div className="space-y-8 animate-slide-up">
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
                                    {techStack.map((tech, index) => (
                                        <div
                                            key={index}
                                            className="glass-liquid p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all group border border-white/10 hover:border-cyan-500/40 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                                            style={{ animationDelay: `${index * 40}ms` }}
                                        >
                                            <div className={`text-4xl ${tech.color} group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg`}>
                                                {tech.icon}
                                            </div>
                                            <span className="font-semibold text-xs sm:text-sm text-gray-200 group-hover:text-white transition-colors">{tech.name}</span>
                                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-gray-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30">
                                                {tech.level}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-center pt-2">
                                    <a
                                        href="#skills"
                                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border border-cyan-400/40 text-cyan-300 hover:text-white font-semibold text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group"
                                    >
                                        <span>Explore Full Interactive Skills Matrix &amp; Capabilities</span>
                                        <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Showcase;
