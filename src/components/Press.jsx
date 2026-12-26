"use client";

import React, { useState } from "react";
import { FaAward, FaNewspaper, FaUniversity, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";

const Press = () => {
    const [isArticleExpanded, setIsArticleExpanded] = useState(false);
    const [isAiGuideExpanded, setIsAiGuideExpanded] = useState(false);
    const [isVectorSearchExpanded, setIsVectorSearchExpanded] = useState(false);

    const pressItems = [
        {
            category: "Professional Recognition",
            icon: <FaAward className="text-3xl text-yellow-400" aria-label="Award Icon" />,
            items: [
                {
                    title: "Global Professional Rank: 322",
                    source: "Crunchbase",
                    desc: "Ranked among the top 0.1% of global innovators and founders for contributions to cloud architecture.",
                    link: "https://www.crunchbase.com/person/sifat-musfique",
                    highlight: "Rank #340"
                }
            ]
        },
        {
            category: "Media Mentions",
            icon: <FaNewspaper className="text-3xl text-fuchsia-400" aria-label="Newspaper Icon" />,
            items: [
                {
                    title: "Sifat Musfique Announces FaaS Framework",
                    source: "OpenPR",
                    desc: "Sifat Musfique launches Formula-as-a-Service (FaaS) to solve scalable cloud-based API challenges.",
                    link: "https://www.openpr.com/news/4391159/rising-software-developer-sifat-musfique-redefines-scalable",
                    highlight: "Press Release"
                },
                {
                    title: "Rising Software Developer Sifat Musfique Redefines Scalable",
                    source: "Information Technology",
                    desc: "Sifat Musfique announces a new framework for cloud-based API computational efficiency.",
                    link: "https://iwantmyopenid.org/rising-software-developer-sifat-musfique-redefines-scalable.html?amp=1",
                    highlight: "News"
                },
                {
                    title: "Enhancing Serverless with Agentic FaaS and Musfique Decision Loop",
                    source: "Sysdesai News",
                    desc: "An overview of Formula-as-a-Service (FaaS) and the Musfique Decision Loop (MDL), aiming at evolving serverless environments.",
                    link: "https://www.sysdesai.com/news/YfdYO9e1oyuF",
                    highlight: "Tech News"
                }
            ]
        },
        {
            category: "Research & Academic Work",
            icon: <FaUniversity className="text-3xl text-cyan-400" aria-label="University Icon" />,
            items: [
                {
                    title: "Cache-Friendly Custom Memory Pools vs. Standard Heap Allocators for High-Frequency In-Memory Data Structures: An Empirical Study",
                    source: "Zenodo (DOI: 10.5281/zenodo.25458274)",
                    desc: "An empirical benchmark study comparing cache-friendly custom memory pools against standard heap allocators for high-frequency in-memory data structures.",
                    link: "https://doi.org/10.5281/zenodo.25458274",
                    highlight: "Preprint · Dec 2026"
                },
                {
                    title: "Formula-as-a-Service (FaaS)",
                    source: "ResearchGate",
                    desc: "Developed a distributed cloud API architecture that optimizes mathematical computation latency by 40%.",
                    link: "https://www.researchgate.net/publication/400668231_Formula-as-a-Service_Building_and_Analyzing_a_PHP_and_MySQL_Cloud-Based_API",
                    highlight: "Research Paper"
                },
                {
                    title: "Beyond Reactive Architectures: The Musfique Decision Loop (MDL)",
                    source: "ResearchGate",
                    desc: "Explores the emergence of Agentic FaaS systems through the Musfique Decision Loop, a novel architecture for intelligent, self-directed cloud functions.",
                    link: "https://www.researchgate.net/publication/400998778_Beyond_Reactive_Architectures_The_Musfique_Decision_Loop_MDL_and_the_Emergence_of_Agentic_FaaS_Systems",
                    highlight: "Research Paper"
                },
                {
                    title: "Agentic Orchestration in Diagnostic Medical Imaging: A Musfique Decision Loop Approach",
                    source: "ResearchGate",
                    desc: "Introduces the Musfique Decision Loop (MDL) as a state-action framework to optimize autonomous Agentic Orchestration in diagnostic medical imaging.",
                    link: "https://www.researchgate.net/publication/401495210_Agentic_Orchestration_in_Diagnostic_Medical_Imaging_A_Musfique_Decision_Loop_Approach",
                    highlight: "Research Paper"
                },
                {
                    title: "Agentic FaaS Benchmarks & Methodology",
                    source: "Technical Appendix",
                    desc: "Performance metrics comparing Standard REST API with Agentic FaaS Orchestration, demonstrating a 30% latency reduction.",
                    link: "/research/faas-benchmarks",
                    highlight: "Benchmarks"
                },
                {
                    title: "Building a Production-Grade AI Agent from Scratch in 2026",
                    source: "Towards AI",
                    desc: "A principles-first guide on creating an advanced AI agent from scratch with Python, emphasizing efficiency and robustness.",
                    link: "https://pub.towardsai.net/building-a-production-grade-ai-agent-from-scratch-in-2026-a-principles-first-guide-5b21754dc201",
                    highlight: "Technical Guide"
                },
                {
                    title: "Building a High-Performance Vector Search Engine from Scratch in 2026",
                    source: "Towards AI",
                    desc: "A comprehensive guide on engineering a high-performance vector search engine from the ground up, focusing on scalability and efficient similarity search.",
                    link: "https://pub.towardsai.net/building-a-high-performance-vector-search-engine-from-scratch-in-2026-9a6d20b516b7",
                    highlight: "Technical Guide"
                }
            ]
        }
    ];

    const lastUpdated = "December 26, 2026";

    return (
        <section id="press" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-16" data-aos="fade-up">
                    Press & <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Publications</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pressItems.map((section, index) => (
                        <div
                            key={index}
                            className="glass-liquid rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 group"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                                    {section.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-200">{section.category}</h3>
                            </div>

                            <div className="space-y-6">
                                {section.items.map((item, idx) => (
                                    <a
                                        key={idx}
                                        href={item.link}
                                        target={item.link === "#" ? "_self" : "_blank"}
                                        rel="noopener noreferrer"
                                        className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/5 group/item"
                                        aria-label={`Read more about ${item.title}`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-bold px-2 py-1 rounded-md bg-white/10 text-cyan-300 border border-white/5">
                                                {item.highlight}
                                            </span>
                                            <FaExternalLinkAlt className="text-gray-400 group-hover/item:text-white text-xs transition-colors" aria-hidden="true" />
                                        </div>
                                        <h4 className="font-bold text-white mb-1 group-hover/item:text-cyan-300 transition-colors">
                                            {item.title}
                                        </h4>
                                        <p className="text-sm text-gray-300 mb-2">{item.source}</p>
                                        <p className="text-xs text-gray-400 line-clamp-2">
                                            {item.desc}
                                        </p>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Expandable Featured Article */}
                <div className="mt-16 glass-liquid rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 shadow-lg" data-aos="fade-up" data-aos-delay="300">
                    <div 
                        className="flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer group gap-4"
                        onClick={() => setIsArticleExpanded(!isArticleExpanded)}
                    >
                        <div>
                            <span className="text-xs font-bold px-2 py-1 rounded-md bg-white/10 text-cyan-300 border border-white/5 mb-3 inline-block">Featured News</span>
                            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                Musfique Decision Loop Cuts Medical Imaging Latency by 30%
                            </h3>
                            <p className="text-gray-400 mt-1">Source: ThatNewAI</p>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 rounded-full text-cyan-400 group-hover:bg-white/10 group-hover:scale-110 transition-all">
                            {isArticleExpanded ? <FaChevronUp className="text-lg" /> : <FaChevronDown className="text-lg" />}
                        </div>
                    </div>
                    
                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isArticleExpanded ? 'max-h-[1000px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="h-px bg-white/10 w-full mb-6"></div>
                        <div className="text-gray-300 space-y-4 leading-relaxed">
                            <p>
                                A recent feature explores how the <strong>Musfique Decision Loop (MDL)</strong> is being applied to diagnostic medical imaging, introducing a novel state-action framework designed to optimize autonomous agentic orchestration. The architecture demonstrates significant improvements in processing distributed, high-resolution MRI and CT imaging data.
                            </p>
                            <p>
                                By replacing traditional reactive data flows with intelligent, self-directed cloud functions, the MDL framework achieves up to a <strong>30% reduction in processing latency</strong>. This presents a major leap forward for high-throughput biomedical data streams where time-to-diagnosis is critical.
                            </p>
                            <div className="pt-4">
                                <a 
                                    href="https://thatnewai.com/news/musfique-decision-loop-cuts-medical-imaging-latency-by-30" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all border border-cyan-500/20 font-medium"
                                >
                                    Read full article on ThatNewAI <FaExternalLinkAlt className="text-xs" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expandable Technical Guide */}
                <div className="mt-8 glass-liquid rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 shadow-lg" data-aos="fade-up" data-aos-delay="400">
                    <div 
                        className="flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer group gap-4"
                        onClick={() => setIsAiGuideExpanded(!isAiGuideExpanded)}
                    >
                        <div>
                            <span className="text-xs font-bold px-2 py-1 rounded-md bg-white/10 text-cyan-300 border border-white/5 mb-3 inline-block">Technical Guide</span>
                            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                Building a Production-Grade AI Agent from Scratch in 2026
                            </h3>
                            <p className="text-gray-400 mt-1">Source: Towards AI</p>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 rounded-full text-cyan-400 group-hover:bg-white/10 group-hover:scale-110 transition-all">
                            {isAiGuideExpanded ? <FaChevronUp className="text-lg" /> : <FaChevronDown className="text-lg" />}
                        </div>
                    </div>
                    
                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isAiGuideExpanded ? 'max-h-[1000px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="h-px bg-white/10 w-full mb-6"></div>
                        <div className="text-gray-300 space-y-4 leading-relaxed">
                            <p>
                                A comprehensive, principles-first guide to building production-grade AI agents from scratch in Python. The article breaks down the evolution of AI agents and emphasizes why <strong>autonomy is a spectrum</strong>, driven by loops like <em>Think → Act → Observe → Repeat</em>.
                            </p>
                            <p>
                                It covers production-critical features essential for enterprise-scale deployment, including <strong>long-term memory, Human-in-the-Loop (HITL)</strong> integration, advanced observability, and robust error recovery mechanisms. The guide provides practical patterns, such as Reflection, Tool Use, Planning, and Collaboration, to avoid common failures and build reliable, self-directing systems.
                            </p>
                            <div className="pt-4">
                                <a 
                                    href="https://pub.towardsai.net/building-a-production-grade-ai-agent-from-scratch-in-2026-a-principles-first-guide-5b21754dc201" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all border border-cyan-500/20 font-medium"
                                >
                                    Read full guide on Towards AI <FaExternalLinkAlt className="text-xs" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expandable Vector Search Guide */}
                <div className="mt-8 glass-liquid rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 shadow-lg" data-aos="fade-up" data-aos-delay="500">
                    <div 
                        className="flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer group gap-4"
                        onClick={() => setIsVectorSearchExpanded(!isVectorSearchExpanded)}
                    >
                        <div>
                            <span className="text-xs font-bold px-2 py-1 rounded-md bg-white/10 text-cyan-300 border border-white/5 mb-3 inline-block">Technical Guide</span>
                            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                Building a High-Performance Vector Search Engine from Scratch in 2026
                            </h3>
                            <p className="text-gray-400 mt-1">Source: Towards AI</p>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 rounded-full text-cyan-400 group-hover:bg-white/10 group-hover:scale-110 transition-all">
                            {isVectorSearchExpanded ? <FaChevronUp className="text-lg" /> : <FaChevronDown className="text-lg" />}
                        </div>
                    </div>
                    
                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isVectorSearchExpanded ? 'max-h-[1000px] mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="h-px bg-white/10 w-full mb-6"></div>
                        <div className="text-gray-300 space-y-4 leading-relaxed">
                            <p>
                                A deep-dive article detailing the architecture and implementation of a modern vector search engine from the ground up. The piece highlights critical engineering choices to achieve high performance and efficient similarity search for AI applications.
                            </p>
                            <p>
                                Key topics include indexing strategies like HNSW, optimizing distance computations, query execution planning, and handling scale efficiently in 2026's AI infrastructure landscape.
                            </p>
                            <div className="pt-4">
                                <a 
                                    href="https://pub.towardsai.net/building-a-high-performance-vector-search-engine-from-scratch-in-2026-9a6d20b516b7" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all border border-cyan-500/20 font-medium"
                                >
                                    Read full guide on Towards AI <FaExternalLinkAlt className="text-xs" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center" data-aos="fade-up" data-aos-delay="600">
                    <p className="text-gray-400 text-sm">
                        Last Updated: <span className="text-gray-300 font-medium">{lastUpdated}</span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Press;
