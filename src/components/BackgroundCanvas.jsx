import React from "react";

const BackgroundCanvas = () => {
    return (
        <div
            className="fixed inset-0 w-full h-full overflow-hidden -z-10 bg-[#030014] pointer-events-none"
            style={{ contain: "strict" }}
        >
            {/* Atmospheric Cosmic Glows (pure radial gradients, zero CSS filter blur) */}
            <div
                className="absolute -top-32 -left-32 w-[780px] h-[780px] rounded-full animate-ambient-drift"
                style={{
                    background: "radial-gradient(circle, rgba(88, 28, 135, 0.24) 0%, rgba(88, 28, 135, 0.08) 42%, transparent 70%)",
                }}
            />
            <div
                className="absolute top-[18%] right-[6%] w-[440px] h-[440px] rounded-full animate-ambient-drift"
                style={{
                    animationDelay: "3s",
                    background: "radial-gradient(circle, rgba(29, 78, 216, 0.22) 0%, rgba(29, 78, 216, 0.06) 45%, transparent 72%)",
                }}
            />
            <div
                className="absolute bottom-[8%] left-[16%] w-[360px] h-[360px] rounded-full animate-ambient-drift"
                style={{
                    animationDelay: "6s",
                    background: "radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(6, 182, 212, 0.05) 45%, transparent 72%)",
                }}
            />

            {/* Subtle Center Depth Glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full"
                style={{
                    background: "radial-gradient(circle, rgba(79, 70, 229, 0.11) 0%, transparent 68%)",
                }}
            />

            {/* Fixed Grid Overlay */}
            <div className="absolute inset-0 bg-grid-fixed z-0" />
        </div>
    );
};

export default BackgroundCanvas;
