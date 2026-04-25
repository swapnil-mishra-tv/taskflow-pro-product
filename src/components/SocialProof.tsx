import { useState, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Testimonials } from './Testimonials';
import { CompanyLogos } from './CompanyLogos';
import { SecurityBadges } from './SecurityBadges';
import { IntegrationLogos } from './IntegrationLogos';

interface SocialProofProps {
  className?: string;
}

export function SocialProof({ className = '' }: SocialProofProps): JSX.Element {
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

  return (
    <section 
      id="social-proof" 
      ref={sectionRef}
      className={`section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden ${className}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.03),transparent_50%)]"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-green-400/10 to-teal-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-purple-400/10 to-pink-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-8 border border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
            Trusted by Engineering Teams
          </div>

          {/* Main Title */}
          <h2 className="text-5xl lg:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-slate-900 via-green-800 to-slate-900 bg-clip-text text-transparent">
              Join 500+ Teams Building Better Software
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            From fast-growing startups to Fortune 500 companies, engineering teams trust TaskFlow Pro 
            to deliver projects faster and with greater predictability.
          </p>
        </div>

        {/* Testimonials Section */}
        <div className={`mb-20 transition-all duration-1000 delay-300 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <Testimonials />
        </div>

        {/* Company Logos Section */}
        <div className={`mb-20 transition-all duration-1000 delay-500 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <CompanyLogos />
        </div>

        {/* Trust Signals Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 transition-all duration-1000 delay-700 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Security & Compliance */}
          <div>
            <SecurityBadges />
          </div>

          {/* Integrations */}
          <div>
            <IntegrationLogos />
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`text-center transition-all duration-1000 delay-900 ${
          isLoaded && isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-slate-600 font-medium">Engineering Teams</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">10M+</div>
                <div className="text-slate-600 font-medium">Tasks Managed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">99.9%</div>
                <div className="text-slate-600 font-medium">Uptime SLA</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">4.9/5</div>
                <div className="text-slate-600 font-medium">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}