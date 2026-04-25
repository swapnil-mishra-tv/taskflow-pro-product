import { useState, useEffect } from 'react';
import { PricingTier } from '../types';
import { usePricingCalculator } from '../hooks/usePricingCalculator';

interface PricingCalculatorProps {
  tiers: PricingTier[];
  selectedTier?: string;
  onTierChange?: (tierId: string) => void;
  className?: string;
}

export function PricingCalculator({ 
  tiers, 
  selectedTier = tiers[0]?.id ?? '',
  onTierChange,
  className = '' 
}: PricingCalculatorProps): JSX.Element {
  const [isVisible, setIsVisible] = useState(false);

  const {
    inputs,
    result,
    setActiveUsers,
    setProjects,
    setBillingCycle,
    setSelectedTier,
    getCurrentTier,
    getRecommendedTier,
    formatCurrency
  } = usePricingCalculator({ tiers });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (selectedTier && selectedTier !== inputs.selectedTier) {
      setSelectedTier(selectedTier);
    }
  }, [selectedTier, inputs.selectedTier, setSelectedTier]);

  useEffect(() => {
    onTierChange?.(inputs.selectedTier);
  }, [inputs.selectedTier, onTierChange]);

  const currentTier = getCurrentTier();
  const recommendedTier = getRecommendedTier();
  const isRecommendedDifferent = recommendedTier && recommendedTier.id !== inputs.selectedTier;

  const handleTierSelect = (tierId: string): void => {
    setSelectedTier(tierId);
  };

  const handleActiveUsersChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value) || 0;
    setActiveUsers(value);
  };

  const handleProjectsChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value) || 0;
    setProjects(value);
  };

  const handleBillingCycleChange = (cycle: 'monthly' | 'annual'): void => {
    setBillingCycle(cycle);
  };

  return (
    <div className={`bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden ${className}`}>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
        <div className="text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Pricing Calculator
          </h3>
          <p className="text-blue-100 text-lg">
            Estimate your costs based on actual usage
          </p>
        </div>
      </div>

      <div className="p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Controls */}
          <div className={`space-y-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <div>
              <h4 className="text-xl font-semibold text-slate-900 mb-6">
                Configure Your Usage
              </h4>

              {/* Active Users Slider */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-slate-700">
                    Active Users per Month
                  </label>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {inputs.activeUsers} users
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={inputs.activeUsers}
                  onChange={handleActiveUsersChange}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>1</span>
                  <span>50</span>
                  <span>100+</span>
                </div>
              </div>

              {/* Projects Slider */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-slate-700">
                    Active Projects
                  </label>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {inputs.projects} projects
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={inputs.projects}
                  onChange={handleProjectsChange}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>1</span>
                  <span>25</span>
                  <span>50+</span>
                </div>
              </div>

              {/* Billing Cycle Toggle */}
              <div className="mb-8">
                <label className="text-sm font-medium text-slate-700 mb-4 block">
                  Billing Cycle
                </label>
                <div className="flex bg-slate-100 rounded-xl p-1">
                  <button
                    onClick={() => handleBillingCycleChange('monthly')}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                      inputs.billingCycle === 'monthly'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => handleBillingCycleChange('annual')}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-300 relative ${
                      inputs.billingCycle === 'annual'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    Annual
                    <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                      Save 15%
                    </span>
                  </button>
                </div>
              </div>

              {/* Tier Selection */}
              <div>
                <label className="text-sm font-medium text-slate-700 mb-4 block">
                  Select Plan
                </label>
                <div className="space-y-3">
                  {tiers.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => handleTierSelect(tier.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                        inputs.selectedTier === tier.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-slate-900">{tier.name}</div>
                          <div className="text-sm text-slate-600">{tier.description}</div>
                        </div>
                        {tier.highlighted && (
                          <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                            Popular
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommendation */}
              {isRecommendedDifferent && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-amber-600 text-sm">💡</span>
                    </div>
                    <div>
                      <div className="font-medium text-amber-800 mb-1">
                        Recommendation
                      </div>
                      <div className="text-sm text-amber-700">
                        Based on your usage, the <strong>{recommendedTier?.name}</strong> plan 
                        would be more cost-effective.
                      </div>
                      <button
                        onClick={() => handleTierSelect(recommendedTier?.id ?? '')}
                        className="text-amber-600 hover:text-amber-700 font-medium text-sm mt-2"
                      >
                        Switch to {recommendedTier?.name} →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Display */}
          <div className={`transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="bg-slate-50 rounded-2xl p-8">
              <h4 className="text-xl font-semibold text-slate-900 mb-6">
                Your Estimated Costs
              </h4>

              {/* Monthly Breakdown */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Base plan</span>
                  <span className="font-medium">{formatCurrency(result.monthlyBase)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">
                    {inputs.activeUsers} active users × {formatCurrency(currentTier?.pricePerUser ?? 0)}
                  </span>
                  <span className="font-medium">{formatCurrency(result.monthlyUsers)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">
                    {inputs.projects} projects × {formatCurrency(currentTier?.pricePerProject ?? 0)}
                  </span>
                  <span className="font-medium">{formatCurrency(result.monthlyProjects)}</span>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-slate-900">Monthly Total</span>
                    <span className="text-2xl font-bold text-blue-600">
                      {formatCurrency(result.monthlyTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Annual Savings */}
              {inputs.billingCycle === 'annual' && result.annualSavings > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8">
                  <div className="text-center">
                    <div className="text-green-800 font-semibold mb-1">Annual Savings</div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(result.annualSavings)}
                    </div>
                    <div className="text-sm text-green-700">
                      Pay annually and save 15%
                    </div>
                  </div>
                </div>
              )}

              {/* Per-User Cost */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
                <div className="text-center">
                  <div className="text-blue-800 font-semibold mb-1">Cost per Active User</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {formatCurrency(result.perUserCost)}
                  </div>
                  <div className="text-sm text-blue-700">per month</div>
                </div>
              </div>

              {/* Comparison with Per-Seat */}
              {result.comparison.savings > 0 && (
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <div className="text-center">
                    <div className="text-purple-800 font-semibold mb-1">
                      Savings vs Per-Seat Pricing
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(result.comparison.savings)}
                    </div>
                    <div className="text-sm text-purple-700">
                      {result.comparison.savingsPercentage.toFixed(0)}% less than traditional pricing
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}