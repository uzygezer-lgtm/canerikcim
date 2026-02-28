import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info-panel solid-block bg-dark text-white p-10">
                        <h2 className="heading-lg text-white mb-6">Bize Ulaşın</h2>
                        <p className="text-slate-300 mb-10 text-lg">
                            Toptan veya perakende mut eriği siparişleriniz için aşağıdaki bilgilerden bizimle iletişime geçebilirsiniz.
                        </p>

                        <div className="contact-methods">
                            <div className="contact-method">
                                <div className="icon-wrapper solid-block">
                                    <Phone size={24} color="var(--color-primary)" />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Telefon / WhatsApp</div>
                                    <a href="tel:+905550000000" className="text-xl font-bold hover:text-primary transition">+90 555 000 00 00</a>
                                </div>
                            </div>

                            <div className="contact-method mt-6">
                                <div className="icon-wrapper solid-block">
                                    <Mail size={24} color="var(--color-primary)" />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">E-Posta</div>
                                    <a href="mailto:info@canerikcim.com" className="text-xl font-bold hover:text-primary transition">info@canerikcim.com</a>
                                </div>
                            </div>

                            <div className="contact-method mt-6">
                                <div className="icon-wrapper solid-block">
                                    <MapPin size={24} color="var(--color-primary)" />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Adres</div>
                                    <address className="text-lg not-italic">
                                        Mut İlçesi, Sera Bölgesi<br />
                                        Mersin, Türkiye
                                    </address>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-slate-400 mb-4 text-sm font-semibold uppercase tracking-wider">Sosyal Medyada Biz</h3>
                            <a href="#" className="social-link solid-block">
                                <Instagram size={20} color="#E1306C" />
                                <span>@canerikcim</span>
                            </a>
                        </div>
                    </div>

                    <div className="contact-form-panel p-6 lg:p-10">
                        <h2 className="heading-lg mb-6">Sipariş Formu</h2>
                        <form className="solid-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Adınız Soyadınız</label>
                                <input type="text" id="name" className="solid-input" placeholder="Ahmet Yılmaz" />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="phone">Telefon Numaranız</label>
                                    <input type="tel" id="phone" className="solid-input" placeholder="0555 000 00 00" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="type">Sipariş Türü</label>
                                    <select id="type" className="solid-input">
                                        <option>Perakende (Bireysel)</option>
                                        <option>Toptan (Ticari)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Mesajınız & Sipariş Detayı</label>
                                <textarea id="message" rows="4" className="solid-input" placeholder="Kaç kilo almak istiyorsunuz?"></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary w-full btn-lg mt-4">
                                Mesaj Gönder
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
