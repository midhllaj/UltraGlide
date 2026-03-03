import React, { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import gsap from 'gsap';
import ProductCan from '../components/ProductCan';

const ProductDetail = () => {
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);

    const products = [
        {
            id: 1,
            sku: 'UG-CL-500',
            shortName: 'Chain Lube',
            description: 'Formulated for extreme pressure and high RPMs, UltraGlide Chain Lube provides a frictionless protective boundary, vastly extending the life of your mechanical components.',
            features: ['Forms a highly resilient film', 'Reduces friction and wear dramatically', 'O-Ring, X-Ring, and Z-Ring compatible', 'Deep capillary penetration'],
            quantity: '150ml / 500ml',
            texture: '/assets/chain_lube_label.png'
        },
        {
            id: 2,
            sku: 'UG-CC-500',
            shortName: 'Chain Cleaner',
            description: 'A fast-acting, high-strength formula designed to effortlessly melt away stubborn grease, grime, and environmental contaminants without damaging delicate O-rings.',
            features: ['Instantly dissolves tough grease & grime', 'Fast-evaporating formula', '100% safe on O-rings, X-rings, Z-rings', 'Leaves absolutely zero residue'],
            quantity: '500ml',
            texture: '/assets/chain_cleaner_label.png'
        },
        {
            id: 3,
            sku: 'UG-TB-500',
            shortName: 'Throttle Body Cleaner',
            description: 'Engineered to dissolve tough carbon deposits and varnish from throttle bodies and carburetors, instantly restoring smooth idle and optimizing fuel-air mixture.',
            features: ['Aggressively dissolves carbon deposits', 'Immediately improves fuel economy', 'Restores smooth, consistent idle', 'Quick-drying precision formula'],
            quantity: '500ml',
            texture: '/assets/throttle_body_label.png'
        },
        {
            id: 4,
            sku: 'UG-RO-500',
            shortName: 'Rust Off',
            description: 'A high-performance penetrating fluid that rapidly breaks through rust and corrosion, freeing seized parts while leaving a durable, moisture-displacing protective barrier.',
            features: ['Rapidly penetrates fused & rusted parts', 'Aggressively displaces moisture', 'Prevents future oxidation & corrosion', 'Versatile multi-purpose lubricant'],
            quantity: '500ml',
            texture: '/assets/rust_off_label.png'
        }
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Fade in container
            gsap.from(containerRef.current, {
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });

            // Stagger text elements
            if (textContainerRef.current) {
                const textElements = textContainerRef.current.children;
                gsap.from(textElements, {
                    y: 50,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 1,
                    ease: 'power3.out',
                    delay: 0.5
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="w-full min-h-screen bg-primary pt-32 pb-24 relative overflow-hidden">
            {/* Background industrial element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/20 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col gap-32">
                {products.map((product, index) => (
                    <div key={product.id} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 product-row`}>
                        {/* 3D Model Showcase */}
                        <div className="md:w-1/2 h-[50vh] md:h-[70vh] w-full relative">
                            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none animate-pulse">
                                <div className="w-96 h-96 rounded-full bg-secondary/20 blur-3xl"></div>
                            </div>
                            <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
                                <ambientLight intensity={0.6} />
                                <spotLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
                                <spotLight position={[-10, 5, 5]} intensity={0.5} color="#ffffff" />
                                <Environment preset="studio" />
                                <React.Suspense fallback={null}>
                                    <ProductCan textureUrl={product.texture} scale={0.9} position={[0, -0.2, 0]} />
                                </React.Suspense>
                                <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={1} />
                            </Canvas>
                        </div>

                        {/* Product Details Content */}
                        <div className="md:w-1/2 flex flex-col items-start text-left text-white">
                            <p className="text-secondary font-display text-sm tracking-[0.3em] uppercase mb-4">{product.sku}</p>
                            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-widest leading-tight mb-2">
                                UltraGlide <br />
                                <span className="text-gold-gradient">{product.shortName}</span>
                            </h2>
                            <p className="text-2xl font-display text-gray-400 font-light mb-8">{product.quantity}</p>

                            <p className="font-sans text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
                                {product.description}
                            </p>

                            <h3 className="text-xl font-display font-bold text-white uppercase tracking-widest mb-4">Core Benefits</h3>
                            <ul className="flex flex-col gap-3 mb-10 w-full max-w-lg">
                                {product.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 bg-accent/30 border border-white/5 px-4 py-3 rounded-lg">
                                        <span className="text-secondary">✦</span>
                                        <span className="font-sans text-sm text-gray-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex gap-4">
                                <button className="px-8 py-4 bg-secondary text-primary font-sans font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
                                    Enquire Now
                                </button>
                                <button className="px-8 py-4 border border-secondary text-secondary font-sans font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-colors duration-300">
                                    Download TDS
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductDetail;
