import { useState, useEffect } from 'react';
import { Testimonial } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface TestimonialCardProps {
  testimonial: Testimonial;
  onVisible?: () => void;
  isVisible?: boolean;
  className?: string;
}

export function TestimonialCard({ 
  testimonial, 
  onVisible, 
  isVisible = false,
  className = '' 
}: TestimonialCardProps): JSX.Element {
  const [isHovered, setIsHovered] = useState(false);

  const [cardRef, { isIntersecting, hasIntersected }] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '-20px',
    triggerOnce: true,
    onEnter: () => onVisible?.()
  });

  useEffect(() => {
    if (hasIntersected && onVisible) {
      onVisible();
    }
  }, [hasIntersected, onVisible]);

  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name: string): string => {
    const colors = [
      'from-blue-500 to-purple-600',
      'from-green-500 to-teal-600',
      'from-purple-500 to-pink-600',
      'from-amber-500 to-orange-600',
      'from-indigo-500 to-blue-600',
      'from-teal-500 to-cyan-600'
    ];
    const index = name.length % colors.length;
    return colors[index] ?? colors[0];
  };

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl p-8 shadow-lg border border-slate-200/50 hover:shadow-xl transition-all duration-500 group relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background gradient on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 transition-opacity duration-500 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Quote */}
        <div className="mb-8">
          <div className="text-4xl text-blue-500/20 mb-4 font-serif">"</div>
          <blockquote className="text-slate-700 text-lg leading-relaxed font-medium">
            {testimonial.quote}
          </blockquote>
        </div>

        {/* Metrics */}
        {testimonial.metrics && testimonial.metrics.length > 0 && (
          <div className="mb-8">
            <div className="grid grid-cols-1 gap-4">
              {testimonial.metrics.map((metric, index) => (
                <div 
                  key={metric.label}
                  className={`flex items-center justify-between p-3 bg-slate-50 rounded-lg transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  <span className="text-sm font-medium text-slate-600">{metric.label}</span>
                  <div className="flex items-center">
                    <span className={`text-lg font-bold ${
                      metric.improvement ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {metric.value}
                    </span>
                    {metric.improvement && (
                      <div className="ml-2 w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 text-xs">↗</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Author Info */}
        <div className="flex items-center">
          {/* Avatar */}
          <div className={`w-12 h-12 bg-gradient-to-br ${getAvatarColor(testimonial.author)} rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg`}>
            {testimonial.avatar ? (
              <img 
                src={testimonial.avatar} 
                alt={testimonial.author}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.textContent = getInitials(testimonial.author);
                  }
                }}
              />
            ) : (
              getInitials(testimonial.author)
            )}
          </div>

          {/* Author Details */}
          <div>
            <div className="font-semibold text-slate-900 text-lg">
              {testimonial.author}
            </div>
            <div className="text-slate-600 text-sm">
              {testimonial.role}
            </div>
            <div className="text-blue-600 text-sm font-medium">
              {testimonial.company}
            </div>
          </div>
        </div>

        {/* Featured Badge */}
        {testimonial.featured && (
          <div className="absolute top-4 right-4">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              Featured
            </div>
          </div>
        )}
      </div>

      {/* Decorative corner element */}
      <div className={`absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full transition-all duration-500 ${
        isHovered ? 'scale-150 opacity-100' : 'scale-100 opacity-50'
      }`}></div>
    </div>
  );
}