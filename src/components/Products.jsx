import React from 'react';
import { CheckCircle } from 'lucide-react';

const Products = () => {
    const features = [
        "Dalından koptuğu gün kargolanır",
        "Özel darbe emici ambalaj",
        "İhracat standartlarında boylama",
        "Canlı yeşil renk ve kütür kütür doku",
        "Buz aküsü ile soğuk zincir koruması",
        "Zirai ilaç kalıntısız üretim"
    ];

    return (
        <section id="products" className="section-padding bg-slate-50">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="heading-lg mb-4">Ürün Kalitemiz</h2>
                    <p className="text-lead max-w-2xl mx-auto">
                        Turfanda erikte lezzet, tazelik ve görsel kusursuzluk arayanlar için en doğru adres.
                    </p>
                </div>

                <div className="products-grid">
                    <div className="product-card solid-block">
                        <div className="product-image">
                            <img
                                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=600"
                                alt="Turfanda Yeşil Erik"
                            />
                            <div className="product-tag solid-block text-sm">İlk Hasat</div>
                        </div>
                        <div className="product-info p-6">
                            <h3 className="heading-md mb-2">Özel Sera Eriği</h3>
                            <p className="text-muted mb-6">Erkenci dönemde, eşsiz ekşiliği ve sulu yapısıyla özel paketlerinde sunulur.</p>

                            <ul className="product-features">
                                {features.slice(0, 3).map((f, i) => (
                                    <li key={i}><CheckCircle size={18} color="var(--color-primary)" /> {f}</li>
                                ))}
                            </ul>

                            <div className="mt-8">
                                <a href="#contact" className="btn btn-outline w-full text-center">Toptan Fiyat Al</a>
                            </div>
                        </div>
                    </div>

                    <div className="product-card solid-block border-primary">
                        <div className="product-image">
                            <img
                                src="https://images.unsplash.com/photo-1590005354167-6da97ce2311c?auto=format&fit=crop&q=80&w=600"
                                alt="Özel Paket Erik"
                            />
                            <div className="product-tag solid-block bg-primary text-white text-sm">En Çok Tercih Edilen</div>
                        </div>
                        <div className="product-info p-6">
                            <h3 className="heading-md mb-2">Hediyelik & Perakende Kutu</h3>
                            <p className="text-muted mb-6">Özenle seçilmiş, teker teker yerleştirilmiş VIP kutularda gönderim.</p>

                            <ul className="product-features">
                                {features.slice(3, 6).map((f, i) => (
                                    <li key={i}><CheckCircle size={18} color="var(--color-primary)" /> {f}</li>
                                ))}
                            </ul>

                            <div className="mt-8">
                                <a href="#contact" className="btn btn-primary w-full text-center">Sipariş Oluştur</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
