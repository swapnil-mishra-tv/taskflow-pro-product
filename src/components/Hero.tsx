import { useState, useEffect } from 'react';
import { HeroContent, CTAButton, ProductShowcase } from '../types';

interface HeroProps {
  className?: string;
  onPrimaryCTA?: () => void;
  onSecondaryCTA?: () => void;
}

export function Hero({ 
  className = '',
  onPrimaryCTA,
  onSecondaryCTA 
}: HeroProps): JSX.Element {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryClick = async (): Promise<void> => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      onPrimaryCTA?.();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSecondaryClick = (): void => {
    onSecondaryCTA?.();
  };

  const heroContent: HeroContent = {
    headline: "Transform Your Team's Productivity with Data-Driven Insights",
    subheadline: "Analytics-Powered Project Management for Engineering Teams",
    description: "TaskFlow Pro combines intelligent task management with deep analytics to help engineering managers optimize team performance, predict bottlenecks, and deliver projects faster than ever before.",
    primaryCTA: {
      id: 'start-trial',
      label: isLoading ? 'Starting...' : 'Start Free Trial',
      variant: 'primary',
      size: 'large',
      onClick: handlePrimaryClick,
      loading: isLoading,
      disabled: isLoading
    },
    secondaryCTA: {
      id: 'watch-demo',
      label: 'Watch Demo',
      variant: 'outline',
      size: 'large',
      onClick: handleSecondaryClick,
      icon: '▶'
    },
    badge: {
      text: 'Trusted by 500+ Engineering Teams',
      variant: 'success'
    }
  };

  const productShowcase: ProductShowcase = {
    title: 'See TaskFlow Pro in Action',
    description: 'Real-time analytics dashboard showing team velocity, sprint progress, and predictive insights',
    media: {
      type: 'placeholder',
      aspectRatio: '16:9',
      loading: 'eager'
    },
    features: [
      'Real-time team velocity tracking',
      'Predictive sprint analytics',
      'Automated bottleneck detection',
      'Custom performance metrics'
    ]
  };

  const renderCTAButton = (cta: CTAButton): JSX.Element => {
    const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variantClasses = {
      primary: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900/50 shadow-lg hover:shadow-xl',
      secondary: 'bg-amber-500 text-slate-900 hover:bg-amber-400 focus:ring-amber-500/50 shadow-lg hover:shadow-xl',
      outline: 'border-2 border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 focus:ring-slate-900/20 bg-white/80 backdrop-blur-sm',
      ghost: 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:ring-slate-900/20'
    };

    const sizeClasses = {
      small: 'px-4 py-2 text-sm rounded-lg',
      medium: 'px-6 py-3 text-base rounded-xl',
      large: 'px-8 py-4 text-lg rounded-xl'
    };

    return (
      <button
        onClick={cta.onClick}
        disabled={cta.disabled}
        className={`${baseClasses} ${variantClasses[cta.variant]} ${sizeClasses[cta.size]} group`}
        aria-label={cta.label}
      >
        {cta.loading && (
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
        )}
        {cta.icon && !cta.loading && (
          <span className="mr-2 group-hover:scale-110 transition-transform duration-200">{cta.icon}</span>
        )}
        {cta.label}
      </button>
    );
  };

  return (
    <section 
      id="hero" 
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Background with sophisticated gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(245,158,11,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(99,102,241,0.03)_60deg,transparent_120deg)]"></div>
      
      {/* Floating geometric elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-gradient-to-br from-green-400/20 to-teal-500/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Section */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            {heroContent.badge && (
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                {heroContent.badge.text}
              </div>
            )}

            {/* Headlines */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                  Transform Your Team's
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
                  Productivity
                </span>
                <br />
                <span className="text-slate-700 text-4xl lg:text-5xl xl:text-6xl">
                  with Data-Driven Insights
                </span>
              </h1>
              
              <h2 className="text-2xl lg:text-3xl font-semibold text-slate-600 leading-relaxed">
                {heroContent.subheadline}
              </h2>
              
              {heroContent.description && (
                <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
                  {heroContent.description}
                </p>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {renderCTAButton(heroContent.primaryCTA)}
              {heroContent.secondaryCTA && renderCTAButton(heroContent.secondaryCTA)}
            </div>

            {/* Trust indicators */}
            <div className="pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500 mb-4">Trusted by engineering teams at:</p>
              <div className="flex items-center space-x-8 opacity-60">
                {['TechCorp', 'DevFlow', 'CodeBase', 'BuildIt'].map((company) => (
                  <div key={company} className="text-slate-400 font-medium text-lg">
                    {company}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Showcase */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative">
              {/* Main showcase container */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-200/50 backdrop-blur-sm">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{productShowcase.title}</h3>
                  {productShowcase.description && (
                    <p className="text-slate-600">{productShowcase.description}</p>
                  )}
                </div>

                {/* Demo placeholder with sophisticated design */}
                <div className="aspect-video bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 rounded-2xl flex items-center justify-center border border-slate-200 relative overflow-hidden">
                  {/* Simulated dashboard elements */}
                  <div className="absolute inset-4 grid grid-cols-3 gap-4">
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm">
                      <div className="h-2 bg-blue-200 rounded mb-2"></div>
                      <div className="h-4 bg-blue-400 rounded"></div>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm">
                      <div className="h-2 bg-green-200 rounded mb-2"></div>
                      <div className="h-4 bg-green-400 rounded"></div>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm">
                      <div className="h-2 bg-amber-200 rounded mb-2"></div>
                      <div className="h-4 bg-amber-400 rounded"></div>
                    </div>
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-slate-300/50 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl">📊</span>
                      </div>
                      <p className="text-slate-600 font-medium">Interactive Demo</p>
                      <p className="text-slate-500 text-sm">Click to explore</p>
                    </div>
                  </div>
                </div>

                {/* Feature highlights */}
                {productShowcase.features && (
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {productShowcase.features.map((feature, index) => (
                      <div key={feature} className="flex items-center text-sm text-slate-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}