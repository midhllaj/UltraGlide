import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, ScrollRestoration, useLocation } from 'react-router-dom';
import IntroLoader from './components/IntroLoader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';

// ScrollToTop component as ScrollRestoration might only work on standard browser routers
const ScrollToTop = () => {
    const { pathname } = useLocation();
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function AppContent() {
    const [loadingComplete, setLoadingComplete] = useState(false);

    return (
        <>
            <CustomCursor />

            {!loadingComplete && (
                <IntroLoader onComplete={() => setLoadingComplete(true)} />
            )}

            {/* We keep the layout rendered but invisible until loading completes for smooth fade in */}
            <div
                className={`transition-opacity duration-1000 ease-in-out ${loadingComplete ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'
                    }`}
            >
                <ScrollToTop />
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<ProductDetail />} />
                        <Route path="/about" element={<Home />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </>
    );
}

function App() {
    return (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <AppContent />
        </Router>
    );
}

export default App;
