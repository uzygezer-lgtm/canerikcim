import React from 'react';
import { Leaf } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer bg-slate-900 border-t-solid">
            <div className="container py-12">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#home" className="logo mb-4 inline-flex">
                            <div className="logo-icon solid-block bg-primary" style={{ padding: '4px' }}>
                                <img src="/logo.svg" alt="Canerikcim Logo" style={{ width: '100%', height: '100%' }} />
                            </div>
                            <span className="logo-text text-white">Canerikcim</span>
                        </a>
                        <p className="text-slate-400 mt-4 max-w-sm">
                            Mersin Mut'tan tüm Türkiye'ye en taze, kütür kütür ilk hasat yeşil erikleri ulaştırıyoruz.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4 className="text-white font-semibold mb-4 text-lg">Hızlı Menü</h4>
                        <ul>
                            <li><a href="#home" className="text-slate-400 hover:text-primary transition">Ana Sayfa</a></li>
                            <li><a href="#about" className="text-slate-400 hover:text-primary transition">Hakkımızda</a></li>
                            <li><a href="#products" className="text-slate-400 hover:text-primary transition">Ürünlerimiz</a></li>
                            <li><a href="#contact" className="text-slate-400 hover:text-primary transition">İletişim</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="text-white font-semibold mb-4 text-lg">Yasal</h4>
                        <ul>
                            <li><a href="#" className="text-slate-400 hover:text-primary transition">Gizlilik Politikası</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-primary transition">Mesafeli Satış Sözleşmesi</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-primary transition">İptal / İade Koşulları</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom mt-12 pt-8 border-t border-slate-800 text-center text-slate-500">
                    <p>&copy; 2026 Mut Eriği Serası. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
