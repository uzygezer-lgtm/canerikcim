import React from 'react';

const About = () => {
    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image-wrapper">
                        <div className="about-image solid-block image-card">
                            <img
                                src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80"
                                alt="Modern Sera Görünümü"
                            />
                        </div>
                        <div className="experience-badge solid-block bg-primary text-white">
                            <h3>20+ Yıl</h3>
                            <p>Üretim Tecrübesi</p>
                        </div>
                    </div>

                    <div className="about-content">
                        <h2 className="heading-lg mb-6">Neden Mut Eriği?</h2>
                        <p className="text-lead mb-4">
                            Mersin'in Mut ilçesi, kendine has mikrokliması ve Akdeniz rüzgarları sayesinde dünyanın en kaliteli eriklerinin yetiştiği nadir bölgelerdendir.
                        </p>
                        <p className="text-lead mb-6">
                            Modern seralarımızda, geleneksel tarım yöntemlerini güncel tarım teknolojileriyle birleştiriyoruz. Böylece ağaçlardan turfanda döneminde, henüz piyasada yokken en lezzetli ilk hasadı elde ediyoruz.
                        </p>

                        <ul className="about-list">
                            <li>
                                <div className="list-icon solid-block">1</div>
                                <div>
                                    <h4>Geleneksel Emek</h4>
                                    <p>Her bir fidan elle özenle dikilir ve gübrelenir.</p>
                                </div>
                            </li>
                            <li>
                                <div className="list-icon solid-block">2</div>
                                <div>
                                    <h4>Modern Seracılık</h4>
                                    <p>İklimlendirme otomasyonu sayesinde ideal sıcaklık ve nem korunur.</p>
                                </div>
                            </li>
                            <li>
                                <div className="list-icon solid-block">3</div>
                                <div>
                                    <h4>Zirai Kalıntı Yok</h4>
                                    <p>İyi tarım uygulamaları standartlarına harfiyen uyuyoruz.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
