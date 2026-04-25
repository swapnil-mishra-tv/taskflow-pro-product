export type StorageKey = string;

export interface StorageRecord<T> {
  value: T;
  savedAt: string;
}

export interface MenuItem {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface NavigationSection {
  id: string;
  title: string;
  element?: HTMLElement | null;
}

export interface SectionRef {
  [key: string]: HTMLElement | null;
}

export interface ScrollToSectionOptions {
  behavior?: ScrollBehavior;
  block?: ScrollLogicalPosition;
  inline?: ScrollLogicalPosition;
  offset?: number;
}

export interface CTAButton {
  id: string;
  label: string;
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'small' | 'medium' | 'large';
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  description?: string;
  primaryCTA: CTAButton;
  secondaryCTA?: CTAButton;
  badge?: {
    text: string;
    variant: 'success' | 'info' | 'warning' | 'neutral';
  };
}

export interface MediaDisplayOptions {
  type: 'image' | 'video' | 'demo' | 'placeholder';
  src?: string;
  alt?: string;
  aspectRatio: '16:9' | '4:3' | '1:1' | '3:2';
  autoplay?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  poster?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
}

export interface HeroSection {
  id: string;
  content: HeroContent;
  media?: MediaDisplayOptions;
  background: {
    type: 'solid' | 'gradient' | 'image' | 'video';
    value: string;
    overlay?: {
      color: string;
      opacity: number;
    };
  };
  layout: 'centered' | 'split' | 'media-left' | 'media-right';
  animation?: {
    enabled: boolean;
    delay?: number;
    duration?: number;
    easing?: string;
  };
}

export interface ProductShowcase {
  title: string;
  description?: string;
  media: MediaDisplayOptions;
  features?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company?: string;
    avatar?: string;
  };
}

// Analytics Feature Types
export interface AnalyticsFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: FeatureCategory;
  benefits: string[];
  metrics: string[];
  visual: FeatureVisual;
  priority: number;
  isNew?: boolean;
  comingSoon?: boolean;
}

export type FeatureCategory = 
  | 'velocity'
  | 'bottlenecks'
  | 'predictions'
  | 'monitoring'
  | 'performance'
  | 'custom';

export interface FeatureVisual {
  type: VisualType;
  data: VisualData;
  animated: boolean;
  interactive: boolean;
  colorScheme: ColorScheme;
  size: VisualSize;
}

export type VisualType = 
  | 'chart'
  | 'graph'
  | 'dashboard'
  | 'metric'
  | 'timeline'
  | 'heatmap'
  | 'gauge'
  | 'progress';

export type ColorScheme = 
  | 'blue'
  | 'green'
  | 'amber'
  | 'purple'
  | 'red'
  | 'indigo'
  | 'teal'
  | 'slate';

export type VisualSize = 'small' | 'medium' | 'large';

export interface VisualData {
  values?: number[];
  labels?: string[];
  datasets?: ChartDataset[];
  metrics?: MetricData[];
  progress?: ProgressData;
  timeline?: TimelineData[];
  heatmap?: HeatmapData;
  gauge?: GaugeData;
}

export interface ChartDataset {
  label: string;
  data: number[];
  color: string;
  type?: 'line' | 'bar' | 'area';
}

export interface MetricData {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  unit?: string;
}

export interface ProgressData {
  current: number;
  total: number;
  label: string;
  segments?: ProgressSegment[];
}

export interface ProgressSegment {
  value: number;
  color: string;
  label: string;
}

export interface TimelineData {
  date: string;
  value: number;
  label?: string;
  status?: 'completed' | 'in-progress' | 'planned';
}

export interface HeatmapData {
  rows: string[];
  columns: string[];
  values: number[][];
  maxValue: number;
}

export interface GaugeData {
  value: number;
  min: number;
  max: number;
  label: string;
  thresholds?: GaugeThreshold[];
}

export interface GaugeThreshold {
  value: number;
  color: string;
  label: string;
}

// Animation Configuration
export interface AnimationConfig {
  enabled: boolean;
  type: AnimationType;
  duration: number;
  delay: number;
  easing: AnimationEasing;
  trigger: AnimationTrigger;
  repeat?: boolean;
  direction?: AnimationDirection;
}

export type AnimationType = 
  | 'fadeIn'
  | 'fadeInUp'
  | 'fadeInDown'
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'scale'
  | 'rotate'
  | 'bounce'
  | 'pulse'
  | 'shake'
  | 'flip';

export type AnimationEasing = 
  | 'linear'
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'cubic-bezier';

export type AnimationTrigger = 
  | 'immediate'
  | 'scroll'
  | 'hover'
  | 'click'
  | 'focus'
  | 'intersection';

export type AnimationDirection = 
  | 'normal'
  | 'reverse'
  | 'alternate'
  | 'alternate-reverse';

// Intersection Observer Types
export interface IntersectionConfig {
  threshold: number | number[];
  rootMargin: string;
  triggerOnce: boolean;
  skip?: boolean;
}

export interface IntersectionResult {
  isIntersecting: boolean;
  hasIntersected: boolean;
  entry?: IntersectionObserverEntry;
}

// Feature Section Configuration
export interface FeatureSectionConfig {
  title: string;
  subtitle?: string;
  description?: string;
  badge?: {
    text: string;
    variant: 'primary' | 'secondary' | 'success' | 'warning' | 'info';
  };
  layout: FeatureLayout;
  animation: AnimationConfig;
  background: SectionBackground;
}

export type FeatureLayout = 
  | 'grid-2'
  | 'grid-3'
  | 'grid-4'
  | 'masonry'
  | 'carousel'
  | 'stacked';

export interface SectionBackground {
  type: 'solid' | 'gradient' | 'pattern' | 'image';
  value: string;
  opacity?: number;
  overlay?: boolean;
}

// Pricing Types
export interface PricingTier {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  pricePerUser: number;
  pricePerProject: number;
  features: string[];
  limits: PricingLimits;
  highlighted: boolean;
  badge?: string;
  ctaText: string;
  ctaAction: string;
}

export interface PricingLimits {
  maxUsers: number;
  maxProjects: number;
  storageGB: number;
  apiCallsPerMonth: number;
  dataRetentionMonths: number;
}

export interface PricingCalculation {
  activeUsers: number;
  projects: number;
  selectedTier: string;
  monthlyTotal: number;
  annualTotal: number;
  savings: number;
  breakdown: CostBreakdown;
}

export interface CostBreakdown {
  basePrice: number;
  userCosts: number;
  projectCosts: number;
  addOns: number;
  discounts: number;
}

export interface PricingFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  priority: number;
}

export interface ComparisonMetric {
  label: string;
  usageBased: string;
  perSeat: string;
  advantage: boolean;
}

// Pricing Calculator State
export interface CalculatorInputs {
  activeUsers: number;
  totalUsers: number;
  projects: number;
  billingCycle: 'monthly' | 'annual';
  selectedTier: string;
}

export interface CalculatorResult {
  monthlyBase: number;
  monthlyUsers: number;
  monthlyProjects: number;
  monthlyTotal: number;
  annualTotal: number;
  annualSavings: number;
  perUserCost: number;
  breakdown: CostBreakdown;
  comparison: {
    perSeatEquivalent: number;
    savings: number;
    savingsPercentage: number;
  };
}

export interface PricingConfig {
  annualDiscount: number;
  perSeatBasePrice: number;
  currency: string;
  currencySymbol: string;
  maxUsers: number;
  maxProjects: number;
}

// Social Proof Types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  metrics: TestimonialMetric[];
  featured: boolean;
  priority: number;
}

export interface TestimonialMetric {
  label: string;
  value: string;
  improvement: boolean;
}

export interface CompanyLogo {
  id: string;
  name: string;
  logoUrl?: string;
  category: LogoCategory;
  size: LogoSize;
  featured: boolean;
  darkMode: boolean;
}

export type LogoCategory = 
  | 'enterprise'
  | 'startup'
  | 'agency'
  | 'saas'
  | 'fintech'
  | 'healthcare'
  | 'ecommerce'
  | 'education';

export type LogoSize = 'small' | 'medium' | 'large';

export interface SecurityBadge {
  id: string;
  name: string;
  description: string;
  badgeUrl?: string;
  verificationUrl?: string;
  category: BadgeCategory;
  priority: number;
}

export type BadgeCategory = 
  | 'security'
  | 'compliance'
  | 'privacy'
  | 'certification'
  | 'audit'
  | 'standard';

export interface Integration {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  category: IntegrationCategory;
  popular: boolean;
  comingSoon: boolean;
}

export type IntegrationCategory = 
  | 'version-control'
  | 'project-management'
  | 'communication'
  | 'ci-cd'
  | 'monitoring'
  | 'design'
  | 'documentation'
  | 'testing';