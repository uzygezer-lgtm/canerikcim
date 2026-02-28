import React from 'react';
import { ArrowRight, PlaneTakeoff, ShieldCheck, Sun } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-grid">
                <div className="hero-content animate-fade-in">
                    <div className="badge solid-block">🔥 2026 Hasat Sezonu Başladı</div>
                    <h1 className="heading-xl">
                        Mersin Mut'un <span className="highlight-text">Kütür Kütür</span> Doğal Eriği
                    </h1>
                    <p className="text-lead mt-6">
                        Özel seralarımızda, dalından koparıldığı gün tazeliğiyle sofranıza geliyor. Türkiye'nin ve dünyanın dört bir yanına taze erik gönderimi sağlıyoruz.
                    </p>
                    <div className="hero-actions mt-8">
                        <a href="#contact" className="btn btn-primary btn-lg">
                            Hemen Sipariş Ver <ArrowRight size={20} />
                        </a>
                        <a href="#about" className="btn btn-outline btn-lg">
                            Sera Hakkında
                        </a>
                    </div>

                    <div className="hero-features mt-10">
                        <div className="feature-item">
                            <Sun size={20} color="var(--color-primary)" />
                            <span>Bol Güneşli Mut İklimi</span>
                        </div>
                        <div className="feature-item">
                            <ShieldCheck size={20} color="var(--color-primary)" />
                            <span>%100 Doğal Üretim</span>
                        </div>
                        <div className="feature-item">
                            <PlaneTakeoff size={20} color="var(--color-primary)" />
                            <span>Hızlı Kargo</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image-container">
                    <div className="hero-image solid-block image-card">
                        <img
                            src="/plums.png"
                            alt="Taze Yeşil Erik"
                            className="object-cover"
                        />
                    </div>
                    <div className="floating-badge solid-block">
                        <span className="text-2xl font-bold">1. Kalite</span>
                        <span className="text-sm">İhracat Standartı</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
