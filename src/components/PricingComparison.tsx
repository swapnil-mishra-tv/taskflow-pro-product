import { useState } from 'react';
import { ComparisonMetric } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface PricingComparisonProps {
  className?: string;
}

const comparisonMetrics: ComparisonMetric[] = [
  {
    label: 'Pricing Model',
    usageBased: 'Pay for active users only',
    perSeat: 'Pay for all licensed seats',
    advantage: true
  },
  {
    label: 'Cost Efficiency',
    usageBased: 'Scales with actual usage',
    perSeat: 'Fixed cost regardless of usage',
    advantage: true
  },
  {
    label: 'Team Flexibility',
    usageBased: 'Add/remove users anytime',
    perSeat: 'Locked into seat count',
    advantage: true
  },
  {
    label: 'Seasonal Teams',
    usageBased: 'Perfect for variable workloads',
    perSeat: 'Overpay during slow periods',
    advantage: true
  },
  {
    label: 'Budget Predictability',
    usageBased: 'Transparent usage tracking',
    perSeat: 'Fixed monthly cost',
    advantage: false
  },
  {
    label: 'Onboarding Speed',
    usageBased: 'Instant activation',
    perSeat: 'Requires seat provisioning',
    advantage: true
  }
];

export function PricingComparison({ className = '' }: PricingComparisonProps): JSX.Element {
  const [activeExample, setActiveExample] = useState<'small' | 'medium' | 'large'>('medium');

  const [sectionRef, { isIntersecting }] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
    triggerOnce: true
  });

  const examples = {
    small: {
      title: 'Small Team (10 total, 6 active)',
      usageBased: '$156/month',
      perSeat: '$250/month',
      savings: '$94/month',
      description: '6 active developers, 4 inactive seats'
    },
    medium: {
      title: 'Medium Team (25 total, 15 active)',
      usageBased: '$329/month',
      perSeat: '$625/month',
      savings: '$296/month',
      description: '15 active developers, 10 inactive seats'
    },
    large: {
      title: 'Large Team (50 total, 30 active)',
      usageBased: '$609/month',
      perSeat: '$1,250/month',
      savings: '$641/month',
      description: '30 active developers, 20 inactive seats'
    }
  };

  const currentExample = examples[activeExample];

  return (
    <div 
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      className={`${className}`}
    >
      <div className={`text-center mb-16 transition-all duration-1000 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
          Usage-Based vs Per-Seat Pricing
        </h3>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          See how our usage-based model compares to traditional per-seat pricing. 
          Pay only for what you actually use.
        </p>
      </div>

      {/* Cost Comparison Examples */}
      <div className={`bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden mb-16 transition-all duration-1000 delay-200 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-8">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-4">Real-World Savings Calculator</h4>
            <p className="text-green-100">
              See how much teams save with usage-based pricing
            </p>
          </div>
        </div>

        <div className="p-8">
          {/* Team Size Selector */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-100 rounded-xl p-1 flex">
              {Object.entries(examples).map(([key, example]) => (
                <button
                  key={key}
                  onClick={() => setActiveExample(key as 'small' | 'medium' | 'large')}
                  className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeExample === key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)} Team
                </button>
              ))}
            </div>
          </div>

          {/* Comparison Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Usage-Based */}
            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h5 className="text-xl font-bold text-green-800 mb-2">Usage-Based Pricing</h5>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {currentExample.usageBased}
              </div>
              <p className="text-green-700 text-sm mb-4">{currentExample.description}</p>
              <div className="bg-green-100 rounded-lg p-3">
                <div className="text-sm font-medium text-green-800">
                  Only pay for active users
                </div>
              </div>
            </div>

            {/* Per-Seat */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💺</span>
              </div>
              <h5 className="text-xl font-bold text-red-800 mb-2">Per-Seat Pricing</h5>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {currentExample.perSeat}
              </div>
              <p className="text-red-700 text-sm mb-4">{currentExample.description}</p>
              <div className="bg-red-100 rounded-lg p-3">
                <div className="text-sm font-medium text-red-800">
                  Pay for all seats, active or not
                </div>
              </div>
            </div>
          </div>

          {/* Savings Highlight */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-8 text-center">
            <h5 className="text-xl font-bold mb-2">Your Monthly Savings</h5>
            <div className="text-4xl font-bold mb-2">{currentExample.savings}</div>
            <p className="text-purple-100">
              That's {((parseFloat(currentExample.savings.replace(/[$,]/g, '')) / parseFloat(currentExample.perSeat.replace(/[$,]/g, ''))) * 100).toFixed(0)}% less than traditional per-seat pricing
            </p>
          </div>
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className={`bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden transition-all duration-1000 delay-400 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="bg-slate-900 text-white p-8">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-4">Feature Comparison</h4>
            <p className="text-slate-300">
              How usage-based pricing compares across key factors
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-6 font-semibold text-slate-900">Factor</th>
                <th className="text-center p-6 font-semibold text-green-700">Usage-Based</th>
                <th className="text-center p-6 font-semibold text-red-700">Per-Seat</th>
              </tr>
            </thead>
            <tbody>
              {comparisonMetrics.map((metric, index) => (
                <tr 
                  key={metric.label}
                  className={`border-t border-slate-200 transition-all duration-300 hover:bg-slate-50 ${
                    isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${(index * 100) + 600}ms` }}
                >
                  <td className="p-6 font-medium text-slate-900">{metric.label}</td>
                  <td className="p-6 text-center">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      metric.advantage 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {metric.advantage && <span className="mr-2">✓</span>}
                      {metric.usageBased}
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      !metric.advantage 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {!metric.advantage && <span className="mr-2">✓</span>}
                      {metric.perSeat}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className={`text-center mt-16 transition-all duration-1000 delay-600 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-8 max-w-2xl mx-auto">
          <h4 className="text-2xl font-bold mb-4">
            Ready to Start Saving?
          </h4>
          <p className="text-blue-100 mb-6 leading-relaxed">
            Join hundreds of teams who have reduced their tool costs by an average of 40% 
            with our usage-based pricing model.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Calculate Your Savings
            </button>
            <button className="text-white px-8 py-4 rounded-xl font-semibold text-lg hover:text-blue-200 transition-colors duration-300 border border-white/30 hover:border-white/50">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}