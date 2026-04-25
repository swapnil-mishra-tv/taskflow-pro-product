import { useEffect, useRef, useState, useCallback } from 'react';
import { IntersectionConfig, IntersectionResult } from '../types';

interface UseIntersectionObserverOptions extends Partial<IntersectionConfig> {
  onIntersect?: (entry: IntersectionObserverEntry) => void;
  onEnter?: (entry: IntersectionObserverEntry) => void;
  onLeave?: (entry: IntersectionObserverEntry) => void;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<HTMLElement>, IntersectionResult] {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    skip = false,
    onIntersect,
    onEnter,
    onLeave
  } = options;

  const elementRef = useRef<HTMLElement>(null);
  const [result, setResult] = useState<IntersectionResult>({
    isIntersecting: false,
    hasIntersected: false
  });

  const observerRef = useRef<IntersectionObserver | null>(null);
  const hasTriggeredRef = useRef(false);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]): void => {
    const entry = entries[0];
    if (!entry) return;

    const isIntersecting = entry.isIntersecting;
    const wasIntersecting = result.isIntersecting;

    // Update state
    setResult(prev => ({
      isIntersecting,
      hasIntersected: prev.hasIntersected || isIntersecting,
      entry
    }));

    // Call callbacks
    onIntersect?.(entry);

    if (isIntersecting && !wasIntersecting) {
      onEnter?.(entry);
      hasTriggeredRef.current = true;
    } else if (!isIntersecting && wasIntersecting) {
      onLeave?.(entry);
    }

    // Disconnect if triggerOnce and has triggered
    if (triggerOnce && hasTriggeredRef.current && observerRef.current) {
      observerRef.current.disconnect();
    }
  }, [result.isIntersecting, onIntersect, onEnter, onLeave, triggerOnce]);

  useEffect(() => {
    const element = elementRef.current;
    
    if (skip || !element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Clean up existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Create new observer
    observerRef.current = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    });

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, rootMargin, skip, handleIntersection]);

  // Reset when triggerOnce changes
  useEffect(() => {
    if (!triggerOnce) {
      hasTriggeredRef.current = false;
    }
  }, [triggerOnce]);

  return [elementRef, result];
}

// Hook for multiple elements
export function useIntersectionObserverMultiple(
  count: number,
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<HTMLElement>[], IntersectionResult[]] {
  const refs = useRef<React.RefObject<HTMLElement>[]>([]);
  const [results, setResults] = useState<IntersectionResult[]>([]);

  // Initialize refs array
  if (refs.current.length !== count) {
    refs.current = Array.from({ length: count }, () => ({ current: null }));
  }

  // Initialize results array
  useEffect(() => {
    setResults(Array.from({ length: count }, () => ({
      isIntersecting: false,
      hasIntersected: false
    })));
  }, [count]);

  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    skip = false,
    onIntersect,
    onEnter,
    onLeave
  } = options;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const hasTriggeredRef = useRef<boolean[]>(Array(count).fill(false));

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]): void => {
    entries.forEach(entry => {
      const element = entry.target as HTMLElement;
      const index = refs.current.findIndex(ref => ref.current === element);
      
      if (index === -1) return;

      const isIntersecting = entry.isIntersecting;
      const wasIntersecting = results[index]?.isIntersecting ?? false;

      // Update state for this specific element
      setResults(prev => {
        const newResults = [...prev];
        newResults[index] = {
          isIntersecting,
          hasIntersected: (prev[index]?.hasIntersected ?? false) || isIntersecting,
          entry
        };
        return newResults;
      });

      // Call callbacks
      onIntersect?.(entry);

      if (isIntersecting && !wasIntersecting) {
        onEnter?.(entry);
        hasTriggeredRef.current[index] = true;
      } else if (!isIntersecting && wasIntersecting) {
        onLeave?.(entry);
      }

      // Unobserve if triggerOnce and has triggered
      if (triggerOnce && hasTriggeredRef.current[index] && observerRef.current) {
        observerRef.current.unobserve(element);
      }
    });
  }, [results, onIntersect, onEnter, onLeave, triggerOnce]);

  useEffect(() => {
    if (skip || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Clean up existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Create new observer
    observerRef.current = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    });

    // Observe all elements
    refs.current.forEach(ref => {
      if (ref.current) {
        observerRef.current?.observe(ref.current);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, rootMargin, skip, handleIntersection, count]);

  return [refs.current, results];
}