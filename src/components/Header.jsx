import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Ana Sayfa', href: '#home' },
        { name: 'Hakkımızda', href: '#about' },
        { name: 'Ürünlerimiz', href: '#products' },
        { name: 'İletişim', href: '#contact' }
    ];

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-content">
                <a href="#home" className="logo">
                    <div className="logo-icon solid-block" style={{ padding: '6px' }}>
                        <img src="/logo.svg" alt="Canerikcim Logo" style={{ width: '100%', height: '100%' }} />
                    </div>
                    <span className="logo-text">Canerikcim</span>
                </a>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '1rem' }}>Sipariş Ver</a>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Menüyü aç"
                >
                    {mobileMenuOpen ? <X size={24} color="var(--color-secondary)" /> : <Menu size={24} color="var(--color-secondary)" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-nav-inner solid-block">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="mobile-nav-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-primary w-full text-center" onClick={() => setMobileMenuOpen(false)}>Sipariş Ver</a>
                </div>
            </div>
        </header>
    );
};

export default Header;
