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