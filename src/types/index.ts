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