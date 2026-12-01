"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AosInit() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            delay: 0,
            once: true,
            mirror: false,
            anchorPlacement: "top-bottom",
            offset: 20,
        });

        AOS.refresh();

        let resizeTimer = null;
        const handleResize = () => {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                AOS.refresh();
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
