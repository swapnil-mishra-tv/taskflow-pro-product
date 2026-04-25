import { useState } from 'react';
import { PricingTier } from '../types';
import { PricingCalculator } from './PricingCalculator';
import { PricingTierCard } from './PricingTierCard';
import { PricingComparison } from './PricingComparison';
import { PricingFAQ } from './PricingFAQ';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface PricingProps {
  className?: string;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small teams getting started with analytics',
    basePrice: 0,
    pricePerUser: 8,
    pricePerProject: 5,
    features: [
      'Up to 10 active users',
      'Basic velocity tracking',
      'Sprint analytics',
      'Email support',
      '30-day data retention',
      'Standard integrations'
    ],
    limits: {
      maxUsers: 10,
      maxProjects: 5,
      storageGB: 5,
      apiCallsPerMonth: 1000,
      dataRetentionMonths: 1
    },
    highlighted: false,
    ctaText: 'Start Free Trial',
    ctaAction: 'trial'
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Advanced analytics for growing engineering teams',
    basePrice: 49,
    pricePerUser: 12,
    pricePerProject: 8,
    features: [
      'Up to 50 active users',
      'Advanced velocity & bottleneck analytics',
      'Predictive insights',
      'Custom dashboards',
      'Priority support',
      '1-year data retention',
      'API access',
      'Advanced integrations'
    ],
    limits: {
      maxUsers: 50,
      maxProjects: 25,
      storageGB: 50,
      apiCallsPerMonth: 10000,
      dataRetentionMonths: 12
    },
    highlighted: true,
    badge: 'Most Popular',
    ctaText: 'Start Free Trial',
    ctaAction: 'trial'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Comprehensive solution for large organizations',
    basePrice: 199,
    pricePerUser: 15,
    pricePerProject: 12,
    features: [
      'Unlimited active users',
      'Full analytics suite',
      'Custom AI models',
      'White-label options',
      'Dedicated success manager',
      'Unlimited data retention',
      'Custom integrations',
      'SLA guarantee',
      'Advanced security & compliance'
    ],
    limits: {
      maxUsers: 1000,
      maxProjects: 100,
      storageGB: 500,
      apiCallsPerMonth: 100000,
      dataRetentionMonths: 60
    },
    highlighted: false,
    ctaText: 'Contact Sales',
    ctaAction: 'contact'
  }
];

export function Pricing({ className = '' }: PricingProps): JSX.Element {
  const [showCalculator, setShowCalculator] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('professional');

  const [sectionRef, { isIntersecting }] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
    triggerOnce: true
  });

  const handleTierSelect = (tierId: string): void => {
    setSelectedTier(tierId);
    if (!showCalculator) {
      setShowCalculator(true);
    }
  };

  const handleCalculatorToggle = (): void => {
    setShowCalculator(!showCalculator);
  };

  const handleStartTrial = (tierId: string): void => {
    // In a real app, this would navigate to signup with the selected tier
    console.log('Starting trial for tier:', tierId);
  };

  const handleContactSales = (): void => {
    // In a real app, this would open contact form or navigate to contact page
    console.log('Opening contact sales');
  };

  return (
    <section 
      id="pricing" 
      ref={sectionRef as React.RefObject<HTMLElement>}
      className={`section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden ${className}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.03),transparent_50%)]"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-amber-400/10 to-orange-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-8 border border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
            Usage-Based Pricing
          </div>

          {/* Main Title */}
          <h2 className="text-5xl lg:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent">
              Pay Only for What You Use
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Our usage-based pricing model scales with your team's actual activity. 
            Pay for active users and projects, not seats that sit empty.
          </p>

          {/* Calculator Toggle */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleCalculatorToggle}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover-lift"
            >
              {showCalculator ? 'Hide Calculator' : 'Calculate Your Savings'}
            </button>
            <p className="text-slate-500 text-sm">
              See how much you can save vs traditional per-seat pricing
            </p>
          </div>
        </div>

        {/* Pricing Calculator */}
        {showCalculator && (
          <div className={`mb-20 transition-all duration-700 ${
            showCalculator ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <PricingCalculator 
              tiers={pricingTiers}
              selectedTier={selectedTier}
              onTierChange={setSelectedTier}
            />
          </div>
        )}

        {/* Pricing Tiers */}
        <div className={`mb-20 transition-all duration-1000 delay-300 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Choose Your Plan
            </h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              All plans include our core analytics features. Scale up as your team grows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div
                key={tier.id}
                className={`transition-all duration-700 ${
                  isIntersecting 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${(index * 200) + 600}ms` 
                }}
              >
                <PricingTierCard
                  tier={tier}
                  isSelected={selectedTier === tier.id}
                  onSelect={() => handleTierSelect(tier.id)}
                  onStartTrial={() => handleStartTrial(tier.id)}
                  onContactSales={handleContactSales}
                />
              </div>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="text-center mt-12">
            <p className="text-slate-600 mb-4">All plans include a 14-day free trial • No credit card required</p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                99.9% Uptime SLA
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                SOC 2 Compliant
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                24/7 Support
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                GDPR Ready
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Comparison */}
        <div className={`mb-20 transition-all duration-1000 delay-500 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <PricingComparison />
        </div>

        {/* FAQ Section */}
        <div className={`transition-all duration-1000 delay-700 ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <PricingFAQ />
        </div>
      </div>
    </section>
  );
}