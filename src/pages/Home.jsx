import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCan from '../components/ProductCan';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const heroTextRef = useRef(null);
    const aboutRef = useRef(null);
    const productsRef = useRef(null);
    const [hoveredProduct, setHoveredProduct] = useState(null);

    useEffect(() => {
        // Hero Text Animation
        const ctx = gsap.context(() => {
            const chars = heroTextRef.current.querySelectorAll('.char');
            gsap.from(chars, {
                y: 100,
                opacity: 0,
                rotationX: -90,
                stagger: 0.05,
                duration: 1.5,
                ease: 'power4.out',
                delay: 0.5
            });

            // Parallax hero bg
            gsap.to('.hero-bg', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero-section',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });

            // About section fade in
            gsap.from(aboutRef.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: aboutRef.current,
                    start: 'top 80%',
                }
            });

            // Products fade in (using CSS instead or simply removing GSAP dependency here due to Suspense issues)

        });

        return () => ctx.revert();
    }, []);

    const products = [
        {
            id: 1,
            name: 'UltraGlide Chain Lube',
            features: ['Extreme pressure protection', 'Reduces friction & wear', 'O-Ring & X-Ring compatible', 'Water resistant'],
            quantity: '150ml / 500ml',
            texture: '/assets/chain_lube_label.png'
        },
        {
            id: 2,
            name: 'UltraGlide Chain Cleaner',
            features: ['Removes tough grease & grime', 'Fast acting formula', 'Safe on O-rings', 'Leaves no residue'],
            quantity: '500ml',
            texture: '/assets/chain_cleaner_label.png'
        },
        {
            id: 3,
            name: 'UltraGlide Throttle Body Cleaner',
            features: ['Dissolves carbon deposits', 'Improves fuel economy', 'Smoothes rough idle', 'Quick drying'],
            quantity: '500ml',
            texture: '/assets/throttle_body_label.png'
        },
        {
            id: 4,
            name: 'UltraGlide Rust Off',
            features: ['Penetrates rusted parts', 'Displaces moisture', 'Prevents future corrosion', 'Multi-purpose lubricant'],
            quantity: '500ml',
            texture: '/assets/rust_off_label.png'
        }
    ];

    return (
        <div className="w-full bg-primary pb-24">

            {/* 1. Hero Section */}
            <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden py-24 lg:py-0">
                {/* Parallax Background */}
                <div
                    className="hero-bg absolute inset-0 bg-cover bg-center opacity-40"
                    style={{ backgroundImage: 'url(/assets/hero_bg.png)' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-80"></div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8 pointer-events-none">

                    {/* Text Content */}
                    <div className="lg:w-1/2 flex flex-col z-20 text-center lg:text-left items-center lg:items-start">
                        <h1
                            ref={heroTextRef}
                            className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight uppercase tracking-tighter"
                        >
                            <span className="whitespace-nowrap">{'Unleash'.split('').map((char, i) => <span key={i} className="char inline-block text-white">{char}</span>)}</span><br />
                            <span className="whitespace-nowrap">{'Frictionless'.split('').map((char, i) => <span key={i} className="char inline-block text-gold-gradient drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">{char}</span>)}</span><br />
                            <span className="whitespace-nowrap">{'Power'.split('').map((char, i) => <span key={i} className="char inline-block text-white">{char}</span>)}</span>
                        </h1>
                        <p className="mt-4 text-gray-300 font-sans text-base md:text-xl max-w-md pointer-events-auto opacity-0 animate-[fadeIn_1s_ease-out_1.5s_forwards]">
                            Precision-engineered lubricants for raw, uncompromised automotive performance.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4 pointer-events-auto opacity-0 animate-[fadeIn_1s_ease-out_1.8s_forwards] justify-center lg:justify-start">
                            <button className="px-6 py-3 md:px-8 md:py-4 bg-secondary text-primary font-sans font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 text-sm md:text-base">
                                Explore Products
                            </button>
                            <button className="px-6 py-3 md:px-8 md:py-4 border border-secondary text-secondary font-sans font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-colors duration-300 text-sm md:text-base">
                                Contact Us
                            </button>
                        </div>
                    </div>

                    {/* 3D Model - smaller on mobile */}
                    <div className="lg:w-1/2 h-[40vh] sm:h-[50vh] lg:h-[80vh] w-full pointer-events-auto relative">
                        {/* Large faint logo behind the 3D can */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                            <span className="font-display font-bold text-[20rem] text-secondary">UG</span>
                        </div>
                        <Canvas camera={{ position: [0, 0, 8], fov: 55 }}>
                            <ambientLight intensity={0.5} />
                            <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1} color="#D4AF37" />
                            <spotLight position={[-10, 5, 10]} angle={0.2} penumbra={1} intensity={0.8} color="#ffffff" />
                            <Environment preset="studio" />
                            <React.Suspense fallback={null}>
                                <ProductCan textureUrl="/assets/chain_lube_label.png" scale={1.3} position={[0, -0.5, 0]} />
                            </React.Suspense>
                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} />
                        </Canvas>
                    </div>
                </div>
            </section>

            {/* 2. About Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div ref={aboutRef} className="bg-accent/30 border border-white/5 backdrop-blur-sm p-12 md:p-16 rounded-2xl flex flex-col lg:flex-row gap-12 items-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <div className="lg:w-1/3 flex justify-center">
                            <div className="w-64 h-64 rounded-2xl overflow-hidden border border-secondary/30 shadow-[0_0_30px_rgba(212,175,55,0.15)] relative">
                                <img
                                    src="/assets/bike_chain.jpg"
                                    alt="UltraGlide precision automotive chain"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
                        <div className="lg:w-2/3 flex flex-col gap-6">
                            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-widest text-white">
                                Ultra<span className="text-secondary">Glide</span>
                            </h2>
                            <p className="text-gray-300 font-sans text-lg leading-relaxed">
                                We are dedicated to providing the highest quality automotive lubricants. Built with precision and tested under extreme conditions, UltraGlide products ensure your machinery operates at peak frictionless performance.
                            </p>


                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Products Section */}
            <section className="py-24 relative" id="products">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col items-center mb-20 text-center">
                        <h2 className="text-sm font-sans tracking-[0.3em] text-secondary uppercase mb-4">Our Arsenal</h2>
                        <h3 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-widest text-white">
                            The <span className="text-gray-500">Products</span>
                        </h3>
                    </div>

                    <div ref={productsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((p) => (
                            <div
                                key={p.id}
                                className="product-card group relative bg-accent/20 border border-white/5 rounded-xl p-6 transition-all duration-500 hover:bg-accent/40 hover:border-secondary/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] flex flex-col h-full"
                                onMouseEnter={() => setHoveredProduct(p.id)}
                                onMouseLeave={() => setHoveredProduct(null)}
                            >
                                {/* 3D Canvas Container */}
                                <div className="h-80 w-full relative mb-8 rounded-lg overflow-hidden bg-primary/50">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/80 z-10 pointer-events-none"></div>
                                    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} className="cursor-pointer">
                                        <ambientLight intensity={0.6} />
                                        <spotLight position={[5, 10, 5]} intensity={1} color="#D4AF37" />
                                        <spotLight position={[-5, 5, 5]} intensity={1} color="#ffffff" />
                                        <React.Suspense fallback={null}>
                                            <ProductCan
                                                textureUrl={p.texture}
                                                scale={1.0}
                                                position={[0, -0.2, 0]}
                                                isHovered={hoveredProduct === p.id}
                                            />
                                        </React.Suspense>
                                        <OrbitControls enableZoom={false} enablePan={false} />
                                    </Canvas>
                                </div>

                                <div className="flex flex-col flex-grow">
                                    <div className="flex justify-between items-start mb-4">
                                        <h4 className="text-xl font-display font-bold tracking-wider uppercase text-white group-hover:text-secondary transition-colors">
                                            {p.name}
                                        </h4>
                                    </div>

                                    <ul className="mb-6 flex-grow flex flex-col gap-2">
                                        {p.features.map((feat, i) => (
                                            <li key={i} className="text-gray-400 text-sm font-sans flex items-start gap-2">
                                                <span className="text-secondary mt-1">▸</span> {feat}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                                        <span className="text-gray-500 font-display text-sm tracking-widest">{p.quantity}</span>
                                        <button className="text-secondary font-sans text-sm uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
                                            View Details <span className="text-lg">→</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
