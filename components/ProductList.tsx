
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

    return (
        <div className="space-y-16 pb-20 bg-white">
            
            {/* Hero principal restaurado */}
            <HeroBanner onNavigate={onNavigate} />

            {/* Sección Visual: Every Me Rose & Probador IA */}
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl" onClick={() => onNavigate('products', 'makeup')}>
                        <img src="https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Rose Aesthetic" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-12 text-white">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E0C3FC] mb-4">La Esencia de la Feminidad</span>
                            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">Colección Rose</h3>
                            <p className="text-base opacity-90 mb-8 max-w-sm font-light">Suavidad, frescura y tonos rosados para realzar tu belleza natural cada día.</p>
                            <button className="bg-white text-black font-bold py-3.5 px-10 rounded-full text-[11px] uppercase tracking-widest w-fit hover:bg-[#E0C3FC] transition-colors shadow-lg">Comprar Ahora</button>
                        </div>
                    </div>
                    <div className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl" onClick={() => onNavigate('ia')}>
                        <img src="https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Probador IA" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-12 text-white">
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E0C3FC] mb-4">Prueba antes de comprar</span>
                            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">Probador Virtual</h3>
                            <p className="text-base opacity-90 mb-8 max-w-sm font-light">Utiliza nuestra tecnología de IA para ver cómo te quedan los tonos de maquillaje en tiempo real.</p>
                            <button className="bg-[#E0C3FC] text-black font-bold py-3.5 px-10 rounded-full text-[11px] uppercase tracking-widest w-fit hover:bg-white transition-colors shadow-lg">Abrir Cámara</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Productos Destacados */}
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-10 border-b border-gray-100 pb-6">
                    <h3 className="text-3xl font-black text-black uppercase tracking-tighter">Novedades Rose 2026</h3>
                    <button onClick={() => onNavigate('products', 'makeup')} className="text-gray-400 font-bold uppercase text-[11px] tracking-widest hover:text-[#E0C3FC] transition-colors">Ver todo el catálogo →</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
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

            {/* Banner Especial Caja de Regalo (Estética Rose) */}
            <div className="container mx-auto px-4">
                <div className="bg-[#fdf2f8] border border-[#fce7f3] rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-16 shadow-inner">
                    <div className="md:w-1/2 flex justify-center">
                        <img 
                            src="https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F48675%2F48675_1.png" 
                            alt="Caja Regalo Rose" 
                            className="w-96 h-auto drop-shadow-[0_35px_35px_rgba(224,195,252,0.4)] transform hover:rotate-2 transition-transform duration-700" 
                        />
                    </div>
                    <div className="md:w-1/2 text-center md:text-left">
                        <span className="text-[#E0C3FC] font-black uppercase text-xs tracking-[0.4em] mb-4 block">Edición Limitada</span>
                        <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8 text-black leading-none">Trío de Cuidado Universal</h2>
                        <p className="text-xl text-gray-600 mb-12 font-medium italic leading-relaxed">
                            El regalo perfecto para unos labios y piel siempre hidratados. Presentado en nuestra caja premium de colección.
                        </p>
                        <button 
                            onClick={() => onNavigate('productDetail', allProducts.find(p => p.id === 48675))}
                            className="bg-black text-white font-black py-5 px-14 rounded-full shadow-2xl hover:bg-[#E0C3FC] hover:text-black transition-all transform hover:scale-105 uppercase tracking-widest text-[11px]"
                        >
                            Comprar Set por 13,85€
                        </button>
                    </div>
                </div>
            </div>

            {/* Skincare & Wellness Section */}
            <div className="bg-gray-50 py-24 border-y border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.5em] mb-4">Rutina Avanzada</h3>
                        <h2 className="text-4xl font-black text-black uppercase tracking-tighter">Skincare Essentials</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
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
