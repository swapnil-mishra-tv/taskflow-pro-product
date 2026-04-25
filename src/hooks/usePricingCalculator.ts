import { useState, useCallback, useMemo } from 'react';
import { PricingTier, CalculatorInputs, CalculatorResult, PricingConfig, CostBreakdown } from '../types';

interface UsePricingCalculatorOptions {
  tiers: PricingTier[];
  config?: Partial<PricingConfig>;
}

interface UsePricingCalculatorReturn {
  inputs: CalculatorInputs;
  result: CalculatorResult;
  updateInputs: (updates: Partial<CalculatorInputs>) => void;
  setActiveUsers: (users: number) => void;
  setProjects: (projects: number) => void;
  setBillingCycle: (cycle: 'monthly' | 'annual') => void;
  setSelectedTier: (tierId: string) => void;
  getCurrentTier: () => PricingTier | null;
  getRecommendedTier: () => PricingTier | null;
  calculateSavingsVsPerSeat: () => number;
  formatCurrency: (amount: number) => string;
}

const defaultConfig: PricingConfig = {
  annualDiscount: 0.15, // 15% discount for annual billing
  perSeatBasePrice: 25, // $25 per seat for comparison
  currency: 'USD',
  currencySymbol: '$',
  maxUsers: 1000,
  maxProjects: 100
};

export function usePricingCalculator({ 
  tiers, 
  config = {} 
}: UsePricingCalculatorOptions): UsePricingCalculatorReturn {
  const finalConfig = { ...defaultConfig, ...config };

  const [inputs, setInputs] = useState<CalculatorInputs>({
    activeUsers: 5,
    totalUsers: 10,
    projects: 3,
    billingCycle: 'monthly',
    selectedTier: tiers[0]?.id ?? ''
  });

  const updateInputs = useCallback((updates: Partial<CalculatorInputs>): void => {
    setInputs(prev => ({ ...prev, ...updates }));
  }, []);

  const setActiveUsers = useCallback((users: number): void => {
    const clampedUsers = Math.max(1, Math.min(users, finalConfig.maxUsers));
    updateInputs({ 
      activeUsers: clampedUsers,
      totalUsers: Math.max(clampedUsers, inputs.totalUsers)
    });
  }, [updateInputs, inputs.totalUsers, finalConfig.maxUsers]);

  const setProjects = useCallback((projects: number): void => {
    const clampedProjects = Math.max(1, Math.min(projects, finalConfig.maxProjects));
    updateInputs({ projects: clampedProjects });
  }, [updateInputs, finalConfig.maxProjects]);

  const setBillingCycle = useCallback((cycle: 'monthly' | 'annual'): void => {
    updateInputs({ billingCycle: cycle });
  }, [updateInputs]);

  const setSelectedTier = useCallback((tierId: string): void => {
    updateInputs({ selectedTier: tierId });
  }, [updateInputs]);

  const getCurrentTier = useCallback((): PricingTier | null => {
    return tiers.find(tier => tier.id === inputs.selectedTier) ?? null;
  }, [tiers, inputs.selectedTier]);

  const getRecommendedTier = useCallback((): PricingTier | null => {
    // Find the most cost-effective tier for current usage
    const calculations = tiers.map(tier => {
      const monthlyBase = tier.basePrice;
      const monthlyUsers = inputs.activeUsers * tier.pricePerUser;
      const monthlyProjects = inputs.projects * tier.pricePerProject;
      const monthlyTotal = monthlyBase + monthlyUsers + monthlyProjects;
      
      return {
        tier,
        monthlyTotal,
        withinLimits: inputs.activeUsers <= tier.limits.maxUsers && 
                     inputs.projects <= tier.limits.maxProjects
      };
    });

    // Filter to tiers that can handle the usage
    const validTiers = calculations.filter(calc => calc.withinLimits);
    
    if (validTiers.length === 0) {
      return tiers[tiers.length - 1] ?? null; // Return highest tier if none fit
    }

    // Return the cheapest valid tier
    return validTiers.reduce((best, current) => 
      current.monthlyTotal < best.monthlyTotal ? current : best
    ).tier;
  }, [tiers, inputs.activeUsers, inputs.projects]);

  const calculateSavingsVsPerSeat = useCallback((): number => {
    const currentTier = getCurrentTier();
    if (!currentTier) return 0;

    const monthlyBase = currentTier.basePrice;
    const monthlyUsers = inputs.activeUsers * currentTier.pricePerUser;
    const monthlyProjects = inputs.projects * currentTier.pricePerProject;
    const usageBasedTotal = monthlyBase + monthlyUsers + monthlyProjects;

    const perSeatTotal = inputs.totalUsers * finalConfig.perSeatBasePrice;
    
    return Math.max(0, perSeatTotal - usageBasedTotal);
  }, [getCurrentTier, inputs, finalConfig.perSeatBasePrice]);

  const formatCurrency = useCallback((amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: finalConfig.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(amount);
  }, [finalConfig.currency]);

  const result = useMemo((): CalculatorResult => {
    const currentTier = getCurrentTier();
    
    if (!currentTier) {
      return {
        monthlyBase: 0,
        monthlyUsers: 0,
        monthlyProjects: 0,
        monthlyTotal: 0,
        annualTotal: 0,
        annualSavings: 0,
        perUserCost: 0,
        breakdown: {
          basePrice: 0,
          userCosts: 0,
          projectCosts: 0,
          addOns: 0,
          discounts: 0
        },
        comparison: {
          perSeatEquivalent: 0,
          savings: 0,
          savingsPercentage: 0
        }
      };
    }

    // Calculate monthly costs
    const monthlyBase = currentTier.basePrice;
    const monthlyUsers = inputs.activeUsers * currentTier.pricePerUser;
    const monthlyProjects = inputs.projects * currentTier.pricePerProject;
    const monthlyTotal = monthlyBase + monthlyUsers + monthlyProjects;

    // Calculate annual costs with discount
    const annualBeforeDiscount = monthlyTotal * 12;
    const annualDiscount = inputs.billingCycle === 'annual' 
      ? annualBeforeDiscount * finalConfig.annualDiscount 
      : 0;
    const annualTotal = annualBeforeDiscount - annualDiscount;

    // Calculate per-user cost
    const perUserCost = inputs.activeUsers > 0 ? monthlyTotal / inputs.activeUsers : 0;

    // Cost breakdown
    const breakdown: CostBreakdown = {
      basePrice: monthlyBase,
      userCosts: monthlyUsers,
      projectCosts: monthlyProjects,
      addOns: 0, // Could be extended for add-ons
      discounts: inputs.billingCycle === 'annual' ? annualDiscount / 12 : 0
    };

    // Comparison with per-seat pricing
    const perSeatEquivalent = inputs.totalUsers * finalConfig.perSeatBasePrice;
    const savings = Math.max(0, perSeatEquivalent - monthlyTotal);
    const savingsPercentage = perSeatEquivalent > 0 
      ? (savings / perSeatEquivalent) * 100 
      : 0;

    return {
      monthlyBase,
      monthlyUsers,
      monthlyProjects,
      monthlyTotal,
      annualTotal,
      annualSavings: annualDiscount,
      perUserCost,
      breakdown,
      comparison: {
        perSeatEquivalent,
        savings,
        savingsPercentage
      }
    };
  }, [getCurrentTier, inputs, finalConfig]);

  return {
    inputs,
    result,
    updateInputs,
    setActiveUsers,
    setProjects,
    setBillingCycle,
    setSelectedTier,
    getCurrentTier,
    getRecommendedTier,
    calculateSavingsVsPerSeat,
    formatCurrency
  };
}