import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    const formRef = useRef(null);
    const infoRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(infoRef.current.children, {
                x: -50,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: 'power3.out'
            });

            gsap.from(formRef.current, {
                x: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                delay: 0.3
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-primary pt-32 pb-24 relative">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="flex flex-col items-center mb-16 text-center">
                    <h2 className="text-sm font-sans tracking-[0.3em] text-secondary uppercase mb-4">Get in Touch</h2>
                    <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-widest text-white">
                        Contact <span className="text-gold-gradient">Us</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

                    {/* Contact Information */}
                    <div ref={infoRef} className="flex flex-col justify-center">
                        <h3 className="text-2xl font-display font-bold text-white uppercase tracking-widest mb-8">Headquarters</h3>

                        <div className="flex flex-col gap-6 mb-12">
                            <div className="flex gap-4 items-start bg-accent/20 p-6 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <MapPin className="text-secondary mt-1 shrink-0" size={24} />
                                <div>
                                    <h4 className="text-white font-display text-lg tracking-widest uppercase mb-1">Address</h4>
                                    <p className="text-gray-400 font-sans text-sm leading-relaxed">
                                        Alappat Arcade, P.O. Edathum,<br />
                                        Thrissur, Kerala 680568
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start bg-accent/20 p-6 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <Phone className="text-secondary mt-1 shrink-0" size={24} />
                                <div>
                                    <h4 className="text-white font-display text-lg tracking-widest uppercase mb-1">Phone</h4>
                                    <p className="text-gray-400 font-sans text-sm">+91 94468 70535</p>
                                    <p className="text-gray-400 font-sans text-sm">+91 99644 43444, 88911 73511</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start bg-accent/20 p-6 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors">
                                <Mail className="text-secondary mt-1 shrink-0" size={24} />
                                <div>
                                    <h4 className="text-white font-display text-lg tracking-widest uppercase mb-1">Email</h4>
                                    <a href="mailto:trinitymotorsedm@gmail.com" className="text-gray-400 font-sans text-sm hover:text-secondary transition-colors">
                                        trinitymotorsedm@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Minimalist Google Maps placeholder / UI */}
                        <div className="w-full h-64 bg-accent/40 rounded-xl border border-white/10 overflow-hidden relative group cursor-pointer">
                            <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors z-10 flex items-center justify-center pointer-events-none">
                                <div className="bg-black/50 backdrop-blur-md px-6 py-2 rounded-full border border-secondary/50">
                                    <span className="text-secondary font-display tracking-widest text-sm uppercase">Open Map</span>
                                </div>
                            </div>
                            {/* Embedded map representation */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.0031899014197!2d76.1979313!3d10.5284196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ee0072b2abdd%3A0xffa5509ba092e071!2sThrissur%2C%20Kerala!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="UltraGlide Location Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div ref={formRef} className="bg-accent/10 border border-white/5 p-8 md:p-12 rounded-2xl flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full"></div>
                        <h3 className="text-2xl font-display font-bold text-white uppercase tracking-widest mb-8 relative z-10">Send a Message</h3>

                        <form className="flex flex-col gap-6 relative z-10">
                            <div className="relative group">
                                <input type="text" id="name" required className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-secondary transition-colors peer" placeholder=" " />
                                <label htmlFor="name" className="absolute left-0 top-3 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-secondary uppercase tracking-widest">Full Name</label>
                            </div>

                            <div className="relative group">
                                <input type="email" id="email" required className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-secondary transition-colors peer" placeholder=" " />
                                <label htmlFor="email" className="absolute left-0 top-3 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-secondary uppercase tracking-widest">Email Address</label>
                            </div>

                            <div className="relative group">
                                <input type="tel" id="phone" required className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-secondary transition-colors peer" placeholder=" " />
                                <label htmlFor="phone" className="absolute left-0 top-3 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-secondary uppercase tracking-widest">Phone Number</label>
                            </div>

                            <div className="relative group mt-4">
                                <textarea id="message" required rows="4" className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-secondary transition-colors peer resize-none" placeholder=" "></textarea>
                                <label htmlFor="message" className="absolute left-0 top-3 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-secondary uppercase tracking-widest">Your Message</label>
                            </div>

                            <button type="submit" className="mt-6 px-8 py-4 bg-secondary text-primary font-sans font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 w-full">
                                Submit Enquiry
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
