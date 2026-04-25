import { useState, useEffect } from 'react';
import { AnalyticsFeature } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { FeatureVisual } from './FeatureVisual';

interface FeatureCardProps {
  feature: AnalyticsFeature;
  onVisible?: () => void;
  isVisible?: boolean;
  className?: string;
}

export function FeatureCard({ 
  feature, 
  onVisible, 
  isVisible = false,
  className = '' 
}: FeatureCardProps): JSX.Element {
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState<'benefits' | 'metrics'>('benefits');

  const [cardRef, { isIntersecting, hasIntersected }] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '-50px',
    triggerOnce: true,
    onEnter: () => onVisible?.()
  });

  useEffect(() => {
    if (hasIntersected && !isVisible) {
      onVisible?.();
    }
  }, [hasIntersected, isVisible, onVisible]);

  const getCategoryColor = (category: string): string => {
    const colors = {
      velocity: 'blue',
      bottlenecks: 'amber',
      predictions: 'purple',
      monitoring: 'green',
      performance: 'green',
      custom: 'indigo'
    };
    return colors[category as keyof typeof colors] || 'slate';
  };

  const categoryColor = getCategoryColor(feature.category);

  const colorClasses = {
    blue: {
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: 'bg-blue-100 text-blue-600',
      accent: 'text-blue-600',
      border: 'border-blue-200',
      button: 'bg-blue-50 text-blue-700 hover:bg-blue-100'
    },
    amber: {
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: 'bg-amber-100 text-amber-600',
      accent: 'text-amber-600',
      border: 'border-amber-200',
      button: 'bg-amber-50 text-amber-700 hover:bg-amber-100'
    },
    purple: {
      badge: 'bg-purple-100 text-purple-800 border-purple-200',
      icon: 'bg-purple-100 text-purple-600',
      accent: 'text-purple-600',
      border: 'border-purple-200',
      button: 'bg-purple-50 text-purple-700 hover:bg-purple-100'
    },
    green: {
      badge: 'bg-green-100 text-green-800 border-green-200',
      icon: 'bg-green-100 text-green-600',
      accent: 'text-green-600',
      border: 'border-green-200',
      button: 'bg-green-50 text-green-700 hover:bg-green-100'
    },
    indigo: {
      badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      icon: 'bg-indigo-100 text-indigo-600',
      accent: 'text-indigo-600',
      border: 'border-indigo-200',
      button: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
    }
  };

  const colors = colorClasses[categoryColor as keyof typeof colorClasses] || colorClasses.blue;

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      className={`group relative bg-white rounded-3xl border-2 border-slate-200 transition-all duration-500 hover:shadow-2xl hover:border-slate-300 ${
        isIntersecting ? 'animate-fade-in-up' : ''
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* New/Coming Soon Badge */}
      {(feature.isNew || feature.comingSoon) && (
        <div className="absolute -top-3 -right-3 z-10">
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            feature.isNew ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
          }`}>
            {feature.isNew ? 'NEW' : 'COMING SOON'}
          </div>
        </div>
      )}

      <div className="p-8 lg:p-10">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex-1">
            {/* Category Badge */}
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${colors.badge}`}>
              {feature.category.charAt(0).toUpperCase() + feature.category.slice(1)}
            </div>

            {/* Icon and Title */}
            <div className="flex items-center mb-4">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mr-4 transition-all duration-300 ${colors.icon} ${
                isHovered ? 'scale-110 rotate-3' : ''
              }`}>
                {feature.icon}
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2 group-hover:text-slate-800 transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {feature.description}
            </p>
          </div>
        </div>

        {/* Visual Component */}
        <div className="mb-8">
          <FeatureVisual 
            visual={feature.visual} 
            isVisible={isIntersecting || isVisible}
            isHovered={isHovered}
          />
        </div>

        {/* Tabs for Benefits and Metrics */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('benefits')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activeTab === 'benefits'
                  ? `${colors.button} shadow-sm`
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Key Benefits
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                activeTab === 'metrics'
                  ? `${colors.button} shadow-sm`
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              Metrics Tracked
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'benefits' && (
            <div className="space-y-3 animate-fade-in-up">
              {feature.benefits.map((benefit, index) => (
                <div 
                  key={benefit}
                  className="flex items-start transition-all duration-300 hover:translate-x-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 ${colors.icon}`}>
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-slate-700 leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'metrics' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up">
              {feature.metrics.map((metric, index) => (
                <div 
                  key={metric}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-md ${colors.border} bg-slate-50/50`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${colors.icon.split(' ')[0]}`}></div>
                    <span className="font-medium text-slate-800 text-sm">{metric}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <button className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${colors.button} hover:shadow-md group-hover:scale-[1.02]`}>
            <span className="flex items-center justify-center">
              Explore {feature.title}
              <span className={`ml-2 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>
                →
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}