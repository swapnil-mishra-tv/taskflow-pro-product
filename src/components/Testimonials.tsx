import { useState, useEffect } from 'react';
import { Testimonial } from '../types';
import { TestimonialCard } from './TestimonialCard';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface TestimonialsProps {
  className?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'sarah-chen',
    quote: "TaskFlow Pro transformed how we track and optimize our development process. The predictive analytics helped us identify bottlenecks before they became critical issues, and our delivery predictability improved dramatically.",
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'TechFlow Systems',
    avatar: undefined,
    metrics: [
      { label: 'Delivery Speed', value: '+40%', improvement: true },
      { label: 'Sprint Predictability', value: '95%', improvement: true },
      { label: 'Team Satisfaction', value: '+35%', improvement: true }
    ],
    featured: true,
    priority: 1
  },
  {
    id: 'marcus-rodriguez',
    quote: "The real-time bottleneck detection is a game-changer. We went from reactive firefighting to proactive optimization. Our team velocity increased by 45% in just three months.",
    author: 'Marcus Rodriguez',
    role: 'Engineering Manager',
    company: 'DataCore Labs',
    avatar: undefined,
    metrics: [
      { label: 'Team Velocity', value: '+45%', improvement: true },
      { label: 'Cycle Time', value: '-30%', improvement: true },
      { label: 'Bug Resolution', value: '-50%', improvement: true }
    ],
    featured: true,
    priority: 2
  },
  {
    id: 'jennifer-kim',
    quote: "Finally, analytics that actually help engineering managers make better decisions. The usage-based pricing means we only pay for what we use, which is perfect for our growing team.",
    author: 'Jennifer Kim',
    role: 'Head of Engineering',
    company: 'BuildRight Inc',
    avatar: undefined,
    metrics: [
      { label: 'Cost Savings', value: '60%', improvement: true },
      { label: 'Planning Accuracy', value: '90%', improvement: true },
      { label: 'Resource Utilization', value: '+25%', improvement: true }
    ],
    featured: true,
    priority: 3
  }
];

export function Testimonials({ className = '' }: TestimonialsProps): JSX.Element {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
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

  const handleCardVisible = (cardId: string): void => {
    setVisibleCards(prev => new Set([...prev, cardId]));
  };

  const featuredTestimonials = testimonials
    .filter(t => t.featured)
    .sort((a, b) => a.priority - b.priority);

  return (
    <div 
      ref={sectionRef}
      className={`${className}`}
    >
      {/* Section Header */}
      <div className={`text-center mb-16 transition-all duration-1000 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
          What Engineering Leaders Say
        </h3>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Real results from real engineering teams who've transformed their development process with TaskFlow Pro.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {featuredTestimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`transition-all duration-700 ${
              isLoaded && isIntersecting 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
            style={{ 
              transitionDelay: `${(index * 200) + 400}ms` 
            }}
          >
            <TestimonialCard
              testimonial={testimonial}
              onVisible={() => handleCardVisible(testimonial.id)}
              isVisible={visibleCards.has(testimonial.id)}
            />
          </div>
        ))}
      </div>

      {/* Bottom Trust Indicator */}
      <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${
        isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="inline-flex items-center px-6 py-3 bg-blue-50 text-blue-800 rounded-full text-sm font-medium border border-blue-200">
          <div className="flex -space-x-2 mr-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold">
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          Join 500+ engineering leaders who trust TaskFlow Pro
        </div>
      </div>
    </div>
  );
}