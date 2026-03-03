import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const IntroLoader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const logoRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const text3Ref = useRef(null);
    const progressBarRef = useRef(null);
    const [count, setCount] = useState(0);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 1,
                    ease: "power2.inOut",
                    onComplete: () => {
                        if (onComplete) onComplete();
                    }
                });
            }
        });

        // Count-up animation from 0 to 100 over 3 seconds
        const counter = { val: 0 };
        gsap.to(counter, {
            val: 100,
            duration: 3,
            ease: "power2.inOut",
            onUpdate: () => {
                setCount(Math.round(counter.val));
            }
        });

        // Initial state
        gsap.set([text1Ref.current, text2Ref.current, text3Ref.current], {
            y: 50,
            opacity: 0
        });

        // Logo fade in
        tl.to(logoRef.current, {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power3.out"
        })
            .to(progressBarRef.current, {
                width: "100%",
                duration: 3,
                ease: "power2.inOut"
            }, "-=1")
            .to(text1Ref.current, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=2.5")
            .to(text1Ref.current, { y: -50, opacity: 0, duration: 0.8, ease: "power3.in" }, "+=0.2")
            .to(text2Ref.current, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.2")
            .to(text2Ref.current, { y: -50, opacity: 0, duration: 0.8, ease: "power3.in" }, "+=0.2")
            .to(text3Ref.current, {
                y: 0,
                opacity: 1,
                duration: 1,
                scale: 1.1,
                ease: "power4.out"
            }, "-=0.2")
            .to(text3Ref.current, {
                scale: 1,
                duration: 1,
                ease: "power2.inOut"
            });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary overflow-hidden"
        >
            <div className="absolute inset-0 bg-radial-gradient from-accent/20 to-transparent opacity-50 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">

                {/* Animated Logo Container with count-up */}
                <div
                    ref={logoRef}
                    className="mb-12 opacity-0 transform scale-90 flex flex-col items-center"
                >
                    <div className="relative w-28 h-28 mb-6">
                        <div className="absolute inset-0 border-2 border-secondary rounded-full opacity-30 animate-ping" style={{ animationDuration: '3s' }}></div>
                        <div className="absolute inset-2 border-t-2 border-r-2 border-secondary rounded-full animate-spin" style={{ animationDuration: '4s' }}></div>
                        <div className="absolute inset-4 bg-gradient-to-br from-secondary to-yellow-600 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center justify-center">
                            <span className="text-primary font-display font-bold text-xl tracking-tighter leading-none tabular-nums">
                                {count}<span className="text-sm">%</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Text Animations */}
                <div className="relative h-32 w-full flex items-center justify-center">
                    <h2 ref={text1Ref} className="absolute text-2xl md:text-4xl font-display font-light text-white tracking-widest text-center uppercase">
                        Engineering Performance
                    </h2>
                    <h2 ref={text2Ref} className="absolute text-2xl md:text-4xl font-display font-light text-white tracking-widest text-center uppercase">
                        Precision in Motion
                    </h2>
                    <img
                        ref={text3Ref}
                        src="/assets/logo_ultra.png"
                        alt="UltraGlide"
                        className="absolute max-w-[280px] md:max-w-sm w-full h-auto object-contain opacity-0 drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]"
                    />
                </div>

            </div>

            {/* Progress Bar at Bottom */}
            <div className="absolute bottom-12 w-64 h-1 bg-accent rounded-full overflow-hidden">
                <div
                    ref={progressBarRef}
                    className="h-full w-0 bg-gold-gradient shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                ></div>
            </div>
        </div>
    );
};

export default IntroLoader;
