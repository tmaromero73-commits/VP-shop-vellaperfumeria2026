
import React, { useState, useEffect, useCallback } from 'react';
import type { View } from './types';

interface HeroCarouselProps {
    onNavigate: (view: View) => void;
}

const slides = [
    {
        imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&w=1600&q=80',
        title: 'Colección Every Me Rose',
        subtitle: 'Déjate seducir por la fragancia más suave y delicada de la temporada.',
        buttonText: 'DESCUBRE LA MAGIA',
        view: 'ofertas' as View,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80',
        title: 'Beauty Studio Virtual',
        subtitle: 'Pruébate los tonos de tendencia antes de que se agoten con nuestra cámara IA.',
        buttonText: 'PROBAR AHORA',
        view: 'ia' as View,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&w=1600&q=80',
        title: 'Novage+ Proceuticals',
        subtitle: 'Tratamientos avanzados para una piel radiante desde el primer uso.',
        buttonText: 'VER TRATAMIENTOS',
        view: 'products' as View,
    },
];

const HeroCarousel: React.FC<HeroCarouselProps> = ({ onNavigate }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, []);

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 7000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);
    
    return (
        <div className="w-full relative overflow-hidden bg-gray-900 h-[70vh]">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform ${index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                    style={{ backgroundImage: `url(${slide.imageUrl})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent flex items-center">
                        <div className="container mx-auto px-8 md:px-16 text-white max-w-2xl">
                            <h2 className="text-4xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tighter uppercase font-serif drop-shadow-xl">{slide.title}</h2>
                            <p className="text-xl md:text-2xl mb-12 font-medium opacity-95 drop-shadow-md leading-relaxed">{slide.subtitle}</p>
                            <button
                                onClick={() => onNavigate(slide.view)}
                                className="bg-[#E0C3FC] hover:bg-white text-black font-black py-5 px-14 rounded-full shadow-2xl transition-all transform hover:scale-105 uppercase tracking-widest text-[11px]"
                            >
                                {slide.buttonText}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-4">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 rounded-full transition-all duration-500 ${index === currentIndex ? 'bg-[#E0C3FC] w-12' : 'bg-white/30 w-3'}`}
                        aria-label={`Ver slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
