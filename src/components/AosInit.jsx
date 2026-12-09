"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AosInit() {
    useEffect(() => {
        const shouldDisable = () =>
            window.innerWidth < 768 ||
            window.matchMedia("(pointer: coarse)").matches ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            delay: 0,
            once: true,
            mirror: false,
            anchorPlacement: "top-bottom",
            offset: 20,
            disable: shouldDisable,
        });

        if (!shouldDisable()) {
            AOS.refresh();
        }

        let resizeTimer = null;
        const handleResize = () => {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (!shouldDisable()) {
                    AOS.refresh();
                }
            }, 200);
        };

        window.addEventListener("resize", handleResize, { passive: true });
        return () => {
            if (resizeTimer) clearTimeout(resizeTimer);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return null;
}
