import { useCallback } from 'react';
import { ScrollToSectionOptions } from '../types';

export function useScrollToSection() {
  const scrollToSection = useCallback((
    sectionId: string,
    options: ScrollToSectionOptions = {}
  ): void => {
    const {
      behavior = 'smooth',
      block = 'start',
      inline = 'nearest',
      offset = 80
    } = options;

    const element = document.getElementById(sectionId);
    
    if (!element) {
      console.warn(`Section with id "${sectionId}" not found`);
      return;
    }

    const elementPosition = element.offsetTop;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior
    });
  }, []);

  const scrollToTop = useCallback((): void => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  return {
    scrollToSection,
    scrollToTop
  };
}