import { useState, useEffect } from 'react';
import { CompanyLogo, LogoCategory, LogoSize } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface CompanyLogosProps {
  className?: string;
}

const companyLogos: CompanyLogo[] = [
  {
    id: 'techflow',
    name: 'TechFlow Systems',
    logoUrl: undefined,
    category: 'enterprise',
    size: 'large',
    featured: true,
    darkMode: false
  },
  {
    id: 'datacore',
    name: 'DataCore Labs',
    logoUrl: undefined,
    category: 'startup',
    size: 'medium',
    featured: true,
    darkMode: false
  },
  {
    id: 'buildright',
    name: 'BuildRight Inc',
    logoUrl: undefined,
    category: 'saas',
    size: 'medium',
    featured: true,
    darkMode: false
  },
  {
    id: 'cloudnine',
    name: 'CloudNine',
    logoUrl: undefined,
    category: 'enterprise',
    size: 'large',
    featured: true,
    darkMode: false
  },
  {
    id: 'devstream',
    name: 'DevStream',
    logoUrl: undefined,
    category: 'startup',
    size: 'medium',
    featured: true,
    darkMode: false
  },
  {
    id: 'codebase',
    name: 'CodeBase Pro',
    logoUrl: undefined,
    category: 'saas',
    size: 'medium',
    featured: true,
    darkMode: false
  },
  {
    id: 'nextech',
    name: 'NexTech Solutions',
    logoUrl: undefined,
    category: 'enterprise',
    size: 'large',
    featured: true,
    darkMode: false
  },
  {
    id: 'agileflow',
    name: 'AgileFlow',
    logoUrl: undefined,
    category: 'startup',
    size: 'small',
    featured: true,
    darkMode: false
  }
];

export function CompanyLogos({ className = '' }: CompanyLogosProps): JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);

  const [sectionRef, { isIntersecting }] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
    triggerOnce: true
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const featuredLogos = companyLogos.filter(logo => logo.featured);

  const getLogoSizeClasses = (size: LogoSize): string => {
    switch (size) {
      case 'small':
        return 'h-8';
      case 'medium':
        return 'h-10';
      case 'large':
        return 'h-12';
      default:
        return 'h-10';
    }
  };

  const getCategoryColor = (category: LogoCategory): string => {
    const colors = {
      enterprise: 'from-blue-600 to-indigo-700',
      startup: 'from-green-500 to-teal-600',
      saas: 'from-purple-500 to-pink-600',
      agency: 'from-amber-500 to-orange-600',
      fintech: 'from-indigo-500 to-blue-600',
      healthcare: 'from-teal-500 to-cyan-600',
      ecommerce: 'from-rose-500 to-pink-600',
      education: 'from-violet-500 to-purple-600'
    };
    return colors[category] ?? colors.saas;
  };

  const renderLogo = (logo: CompanyLogo): JSX.Element => {
    if (logo.logoUrl) {
      return (
        <img 
          src={logo.logoUrl} 
          alt={`${logo.name} logo`}
          className={`${getLogoSizeClasses(logo.size)} object-contain filter grayscale hover:grayscale-0 transition-all duration-300`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `
                <div class="flex items-center justify-center ${getLogoSizeClasses(logo.size)} px-4 py-2 bg-gradient-to-r ${getCategoryColor(logo.category)} text-white rounded-lg font-semibold text-sm">
                  ${logo.name}
                </div>
              `;
            }
          }}
        />
      );
    }

    return (
      <div className={`flex items-center justify-center ${getLogoSizeClasses(logo.size)} px-4 py-2 bg-gradient-to-r ${getCategoryColor(logo.category)} text-white rounded-lg font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}>
        {logo.name}
      </div>
    );
  };

  return (
    <div 
      ref={sectionRef}
      className={`${className}`}
    >
      {/* Section Header */}
      <div className={`text-center mb-12 transition-all duration-1000 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
          Trusted by Leading Companies
        </h3>
        <p className="text-slate-600 max-w-2xl mx-auto">
          From fast-growing startups to Fortune 500 enterprises, teams choose TaskFlow Pro for reliable project delivery.
        </p>
      </div>

      {/* Logos Grid */}
      <div className={`transition-all duration-1000 delay-300 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center justify-items-center">
          {featuredLogos.map((logo, index) => (
            <div
              key={logo.id}
              className={`transition-all duration-700 hover:scale-110 ${
                isLoaded && isIntersecting 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ 
                transitionDelay: `${(index * 100) + 500}ms` 
              }}
            >
              {renderLogo(logo)}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <p className="text-slate-500 text-sm">
          And hundreds more engineering teams worldwide
        </p>
      </div>
    </div>
  );
}