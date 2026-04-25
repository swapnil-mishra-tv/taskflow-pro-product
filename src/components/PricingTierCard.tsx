import { useState } from 'react';
import { PricingTier } from '../types';

interface PricingTierCardProps {
  tier: PricingTier;
  isSelected?: boolean;
  onSelect?: () => void;
  onStartTrial?: () => void;
  onContactSales?: () => void;
  className?: string;
}

export function PricingTierCard({ 
  tier, 
  isSelected = false,
  onSelect,
  onStartTrial,
  onContactSales,
  className = '' 
}: PricingTierCardProps): JSX.Element {
  const [isHovered, setIsHovered] = useState(false);

  const handleCTAClick = (): void => {
    if (tier.ctaAction === 'trial') {
      onStartTrial?.();
    } else if (tier.ctaAction === 'contact') {
      onContactSales?.();
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getCardClasses = (): string => {
    let classes = 'bg-white rounded-3xl border-2 transition-all duration-500 hover:shadow-2xl group relative overflow-hidden';
    
    if (tier.highlighted) {
      classes += ' border-blue-500 shadow-xl scale-105 lg:scale-110';
    } else if (isSelected) {
      classes += ' border-purple-500 shadow-lg';
    } else {
      classes += ' border-slate-200 hover:border-slate-300';
    }
    
    return classes;
  };

  return (
    <div
      className={`${getCardClasses()} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
    >
      {/* Popular Badge */}
      {tier.highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-blue-500 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
            {tier.badge ?? 'Most Popular'}
          </div>
        </div>
      )}

      {/* Selection Indicator */}
      {isSelected && !tier.highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-purple-500 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
            Selected
          </div>
        </div>
      )}

      {/* Background Gradient */}
      <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${
        isHovered ? 'opacity-5' : ''
      } ${
        tier.highlighted 
          ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
          : 'bg-gradient-to-br from-slate-500 to-slate-700'
      }`}></div>

      <div className="relative z-10 p-8 lg:p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
            {tier.name}
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            {tier.description}
          </p>
        </div>

        {/* Pricing */}
        <div className="text-center mb-8">
          <div className="mb-4">
            {tier.basePrice > 0 ? (
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-slate-900 mb-2">
                  {formatPrice(tier.basePrice)}
                </div>
                <div className="text-slate-600">base price per month</div>
              </div>
            ) : (
              <div>
                <div className="text-4xl lg:text-5xl font-bold text-green-600 mb-2">
                  Free
                </div>
                <div className="text-slate-600">base plan</div>
              </div>
            )}
          </div>

          {/* Usage-based pricing */}
          <div className="bg-slate-50 rounded-2xl p-6 mb-6">
            <div className="text-sm font-medium text-slate-700 mb-4">
              Plus usage-based costs:
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatPrice(tier.pricePerUser)}
                </div>
                <div className="text-slate-600">per active user</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatPrice(tier.pricePerProject)}
                </div>
                <div className="text-slate-600">per project</div>
              </div>
            </div>
          </div>

          {/* Limits */}
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="text-sm font-medium text-blue-800 mb-2">Plan Limits</div>
            <div className="grid grid-cols-2 gap-2 text-xs text-blue-700">
              <div>Up to {tier.limits.maxUsers} users</div>
              <div>Up to {tier.limits.maxProjects} projects</div>
              <div>{tier.limits.storageGB}GB storage</div>
              <div>{tier.limits.dataRetentionMonths}mo retention</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h4 className="font-semibold text-slate-900 mb-4">What's included:</h4>
          <ul className="space-y-3">
            {tier.features.map((feature, index) => (
              <li 
                key={feature}
                className={`flex items-start transition-all duration-300 ${
                  isHovered ? 'translate-x-1' : ''
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <span className="text-slate-700 leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <button 
          onClick={handleCTAClick}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
            tier.highlighted
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
              : isSelected
              ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl'
              : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
          } ${
            isHovered ? 'scale-105' : ''
          }`}
        >
          <span className="flex items-center justify-center">
            {tier.ctaText}
            {tier.ctaAction === 'trial' && (
              <span className={`ml-2 transition-transform duration-300 ${
                isHovered ? 'translate-x-1' : ''
              }`}>
                →
              </span>
            )}
          </span>
        </button>

        {/* Additional Info */}
        {tier.ctaAction === 'trial' && (
          <p className="text-center text-sm text-slate-500 mt-4">
            14-day free trial • No credit card required
          </p>
        )}
        
        {tier.ctaAction === 'contact' && (
          <p className="text-center text-sm text-slate-500 mt-4">
            Custom pricing • Volume discounts available
          </p>
        )}
      </div>

      {/* Hover Effect Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 transition-opacity duration-500 ${
        isHovered ? 'opacity-100' : ''
      }`}></div>
    </div>
  );
}