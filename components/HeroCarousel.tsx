
import React, { useState, useEffect, useCallback } from 'react';
import type { View } from './types';

interface HeroCarouselProps {
    onNavigate: (view: View) => void;
}

const slides = [
    {
        imageUrl: 'https://images.unsplash.com/photo-1599948128635-131846430397?auto=format&fit=crop&w=1600&q=80',
        title: '¡Nueva Era de Belleza 2026!',
        subtitle: 'Lanzamos el Catálogo 1 con lo mejor de The ONE Estocolmo.',
        buttonText: 'VER CATÁLOGO DIGITAL',
        view: 'catalog' as View,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80',
        title: 'Virtual Makeup App',
        subtitle: 'Pruébate los tonos del 2026 con nuestra cámara IA.',
        buttonText: 'PROBAR AHORA',
        view: 'ia' as View,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&w=1600&q=80',
        title: 'Skincare Novage+ Pro',
        subtitle: 'Tecnología bioactiva para resultados visibles en 2 semanas.',
        buttonText: 'VER OFERTAS',
        view: 'products' as View,
    },
];

const HeroCarousel: React.FC<HeroCarouselProps> = ({ onNavigate }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, []);

    useEffect(() => {
        const slideInterval = setInterval(nextSlide, 6000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);
    
    return (
        <div className="w-full relative overflow-hidden bg-gray-900 h-[65vh]">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform ${index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                    style={{ backgroundImage: `url(${slide.imageUrl})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex items-center">
                        <div className="container mx-auto px-8 md:px-16 text-white max-w-2xl">
                            <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight uppercase font-serif">{slide.title}</h2>
                            <p className="text-lg md:text-xl mb-10 font-light opacity-90">{slide.subtitle}</p>
                            <button
                                onClick={() => onNavigate(slide.view)}
                                className="bg-[#00a45d] hover:bg-[#008c4f] text-white font-bold py-4 px-12 rounded-full shadow-2xl transition-all transform hover:scale-105 uppercase tracking-widest text-[10px]"
                            >
                                {slide.buttonText}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-[#00a45d] w-8' : 'bg-white/40'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
