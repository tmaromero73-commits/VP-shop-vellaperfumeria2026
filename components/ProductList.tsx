
import React from 'react';
import type { View, Product } from './types';
import { allProducts } from './products';
import { ProductCard } from './ProductCard';
import HeroBanner from './HeroCarousel';
import type { Currency } from './currency';

const ProductList: React.FC<{
    onNavigate: (view: View, payload?: any) => void;
    onProductSelect: (product: Product) => void;
    onAddToCart: (product: Product, buttonElement: HTMLButtonElement | null, selectedVariant: Record<string, string> | null) => void;
    onQuickAddToCart: (product: Product, buttonElement: HTMLButtonElement | null, selectedVariant: Record<string, string> | null) => void;
    currency: Currency;
    onQuickView: (product: Product) => void;
}> = ({ onNavigate, onProductSelect, onAddToCart, onQuickAddToCart, currency, onQuickView }) => {
    
    const newestMakeup = allProducts.filter(p => p.category === 'makeup' && p.tag === 'NOVEDAD').slice(0, 4);
    const offerMakeup = allProducts.filter(p => p.category === 'makeup' && p.tag === 'OFERTA').slice(0, 4);
    const skincarePromo = allProducts.filter(p => p.id === 46992 || p.id === 46319);

    return (
        <div className="space-y-16 pb-20 bg-white">
            
            {/* HERO PRINCIPAL 2026 */}
            <HeroBanner onNavigate={onNavigate} />

            {/* BANNER MAQUILLAJE THE ONE & ONCOLOUR EN OFERTA */}
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-lg" onClick={() => onNavigate('products', 'makeup')}>
                        <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Maquillaje The ONE" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#f78df6] mb-2">Colección 2026</span>
                            <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">The ONE Stockholm</h3>
                            <p className="text-sm opacity-90 mb-4">Color de alta tecnología con hasta un 50% de descuento.</p>
                            <button className="bg-white text-black font-bold py-2 px-6 rounded-full text-[10px] uppercase w-fit hover:bg-[#f78df6] transition-colors">Ver Ofertas</button>
                        </div>
                    </div>
                    <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-lg" onClick={() => onNavigate('products', 'makeup')}>
                        <img src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="OnColour Offers" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00a45d] mb-2">Imprescindibles Diarios</span>
                            <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">OnColour Beauty</h3>
                            <p className="text-sm opacity-90 mb-4">Tu look completo por mucho menos de lo que imaginas.</p>
                            <button className="bg-[#00a45d] text-white font-bold py-2 px-6 rounded-full text-[10px] uppercase w-fit hover:bg-black transition-colors">Explorar Todo</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECCIÓN CAJA DE REGALO VERDE TURQUESA (PROMO ESPECIAL) */}
            <div className="container mx-auto px-4">
                <div className="bg-[#008c8c] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="md:w-1/3 flex justify-center">
                        <img 
                            src="https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F48675%2F48675_1.png" 
                            alt="Caja Regalo Oriflame" 
                            className="w-64 h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform hover:scale-110 transition-transform duration-500" 
                        />
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">Caja de Regalo Turquesa: Especial 2026</h2>
                        <p className="text-xl opacity-90 mb-8 max-w-xl font-light">
                            Celebra el inicio de año con nuestra exclusiva edición limitada. Incluye el trío de cremas universales más vendidas por solo <span className="font-bold">13,85€</span>.
                        </p>
                        <button 
                            onClick={() => onNavigate('productDetail', allProducts.find(p => p.id === 48675))}
                            className="bg-white text-[#008c8c] font-black py-4 px-10 rounded-full shadow-xl hover:bg-black hover:text-white transition-all uppercase tracking-widest text-[11px]"
                        >
                            ¡CONSIGUE LA TUYA!
                        </button>
                    </div>
                </div>
            </div>

            {/* PRODUCTOS DESTACADOS: MAQUILLAJE */}
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                    <h3 className="text-2xl font-black text-black uppercase tracking-tighter">Novedades en Maquillaje</h3>
                    <button onClick={() => onNavigate('products', 'makeup')} className="text-[#00a45d] font-bold uppercase text-[10px] tracking-widest hover:underline">Ver Todo →</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {newestMakeup.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            currency={currency}
                            onAddToCart={onAddToCart}
                            onQuickAddToCart={onQuickAddToCart}
                            onProductSelect={onProductSelect}
                            onQuickView={onQuickView}
                        />
                    ))}
                </div>
            </div>

            {/* BANNER PROMO APP MAQUILLAJE VIRTUAL */}
            <div className="container mx-auto px-4">
                <div className="bg-gray-900 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
                    <div className="md:w-1/2">
                        <img 
                            src="https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&w=1000&q=80" 
                            className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700" 
                            alt="Virtual Makeup App"
                        />
                    </div>
                    <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center text-white">
                        <span className="text-[#00a45d] font-black uppercase text-xs tracking-widest mb-4">Experiencia Interactiva</span>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-tight">Virtual Makeup App Oriflame</h2>
                        <p className="text-lg text-gray-400 mb-10 font-light leading-relaxed">
                            No te arriesgues. Pruébate labiales, bases y sombras desde tu móvil con nuestra IA avanzada antes de añadir al carrito. Rápido, divertido y 100% fiel a la realidad.
                        </p>
                        <button 
                            onClick={() => onNavigate('ia')}
                            className="bg-[#00a45d] hover:bg-[#008c4f] text-white font-black py-5 px-12 rounded-full transition-all transform hover:scale-105 uppercase tracking-widest text-[11px] w-fit shadow-lg shadow-[#00a45d]/20"
                        >
                            PROBAR AHORA CON MI CÁMARA
                        </button>
                    </div>
                </div>
            </div>

            {/* OFERTAS SKINCARE */}
            <div className="bg-gray-50 py-16 border-y border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h3 className="text-[10px] font-bold text-[#00a45d] uppercase tracking-[0.3em] mb-2">Tratamientos Avanzados</h3>
                        <h2 className="text-3xl font-black text-black uppercase tracking-tighter">Skincare Essentials 1/2026</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {allProducts.filter(p => p.category === 'skincare').slice(0, 4).map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                currency={currency}
                                onAddToCart={onAddToCart}
                                onQuickAddToCart={onQuickAddToCart}
                                onProductSelect={onProductSelect}
                                onQuickView={onQuickView}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
