
import React, { useState } from 'react';
import type { View } from './types';
import type { Currency } from './currency';

const MenuIcon = () => (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CartIcon = () => (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const MenuLink: React.FC<{ onClick?: () => void, children: React.ReactNode, className?: string }> = ({ onClick, children, className = "" }) => (
    <button onClick={onClick} className={`text-[11px] font-bold text-white hover:text-[#00a45d] transition-colors duration-200 uppercase tracking-widest ${className}`}>
        {children}
    </button>
);

interface HeaderProps {
    onNavigate: (view: View, payload?: any) => void;
    currency: Currency;
    onCurrencyChange: (currency: Currency) => void;
    cartCount: number;
    onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currency, onCurrencyChange, cartCount, onCartClick }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 flex flex-col shadow-md">
            {/* Top Logo Area (White) */}
            <div className="bg-white py-3 border-b border-gray-100">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex-1 md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-black"><MenuIcon /></button>
                    </div>
                    
                    <div className="flex-shrink-0 mx-auto">
                        <button onClick={() => onNavigate('home')} className="hover:opacity-80 transition-opacity">
                            <img src="https://i0.wp.com/vellaperfumeria.com/wp-content/uploads/2025/06/1000003724-removebg-preview.png" alt="Logo" className="h-16 md:h-20" />
                        </button>
                    </div>

                    <div className="flex-1 flex justify-end items-center gap-4">
                        <button onClick={onCartClick} className="relative p-2 text-black">
                            <CartIcon />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-[#00a45d] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Black Nav Bar (Full Width) */}
            <div className="hidden md:block bg-black w-full border-t border-gray-800">
                <div className="container mx-auto px-4">
                    <nav className="flex justify-center items-center gap-10 h-10">
                        <MenuLink onClick={() => onNavigate('home')}>Inicio</MenuLink>
                        
                        <div className="group relative h-full flex items-center">
                            <MenuLink className="flex items-center gap-1">Tienda <ChevronDownIcon /></MenuLink>
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white text-black shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-8 grid grid-cols-4 gap-8 rounded-b-xl border-t-2 border-[#00a45d]">
                                <div>
                                    <h4 className="font-bold text-xs mb-4 uppercase border-b pb-2">Maquillaje</h4>
                                    <ul className="text-xs space-y-2 text-gray-600">
                                        <li><button onClick={() => onNavigate('products', 'makeup')} className="hover:text-[#00a45d]">The ONE</button></li>
                                        <li><button onClick={() => onNavigate('products', 'makeup')} className="hover:text-[#00a45d]">OnColour</button></li>
                                        <li><button onClick={() => onNavigate('products', 'makeup')} className="hover:text-[#00a45d]">Giordani Gold</button></li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs mb-4 uppercase border-b pb-2">Cuidado Facial</h4>
                                    <ul className="text-xs space-y-2 text-gray-600">
                                        <li><button onClick={() => onNavigate('products', 'skincare')} className="hover:text-[#00a45d]">Novage+</button></li>
                                        <li><button onClick={() => onNavigate('products', 'skincare')} className="hover:text-[#00a45d]">Love Nature</button></li>
                                        <li><button onClick={() => onNavigate('products', 'skincare')} className="hover:text-[#00a45d]">Mascarillas</button></li>
                                    </ul>
                                </div>
                                <div className="col-span-2 flex gap-4 bg-gray-50 p-4 rounded-lg">
                                    <img src="https://media-cdn.oriflame.com/contentImage?externalMediaId=eb8edbeb-1ff0-427f-878c-8b23062b1aa6&name=Promo_split_single_1&inputFormat=jpg" className="w-24 h-24 object-cover rounded" alt="" />
                                    <div>
                                        <h5 className="font-bold text-xs uppercase text-[#00a45d]">Catálogo 1 - 2026</h5>
                                        <p className="text-[10px] text-gray-500 mt-1">Descubre la nueva era de belleza con precios exclusivos de lanzamiento.</p>
                                        <button onClick={() => onNavigate('catalog')} className="text-[10px] font-bold underline mt-2 text-black">VER AHORA</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <MenuLink onClick={() => onNavigate('catalog')}>Catálogo 1 - 2026</MenuLink>
                        <MenuLink onClick={() => onNavigate('ofertas')}>Ofertas</MenuLink>
                        <MenuLink onClick={() => onNavigate('ia')} className="bg-[#00a45d] px-3 py-1 rounded text-white hover:bg-[#008c4f]">App Virtual</MenuLink>
                    </nav>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-black w-full border-t border-gray-800 p-4 flex flex-col gap-4 animate-fade-in text-white">
                    <button onClick={() => {onNavigate('home'); setIsMobileMenuOpen(false)}} className="text-[11px] font-bold uppercase text-left">Inicio</button>
                    <button onClick={() => {onNavigate('catalog'); setIsMobileMenuOpen(false)}} className="text-[11px] font-bold uppercase text-left">Catálogo 2026</button>
                    <button onClick={() => {onNavigate('ofertas'); setIsMobileMenuOpen(false)}} className="text-[11px] font-bold uppercase text-left text-[#00a45d]">Ofertas</button>
                </div>
            )}
        </header>
    );
};

export default Header;
