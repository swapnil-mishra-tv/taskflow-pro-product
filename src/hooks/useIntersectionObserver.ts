import { useEffect, useRef, useState, useCallback } from 'react'
import { IntersectionConfig, IntersectionResult } from '../types'

interface UseIntersectionObserverOptions extends Partial<IntersectionConfig> {
  onEnter?: () => void;
  onExit?: () => void;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): [React.RefObject<HTMLDivElement>, IntersectionResult] {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    skip = false,
    onEnter,
    onExit
  } = options;

  const elementRef = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | undefined>();

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (!entry) return;

      setEntry(entry);
      setIsIntersecting(entry.isIntersecting);

      if (entry.isIntersecting) {
        if (!hasIntersected) {
          setHasIntersected(true);
        }
        onEnter?.();
      } else {
        onExit?.();
      }
    },
    [hasIntersected, onEnter, onExit]
  );

  useEffect(() => {
    const element = elementRef.current;
    if (!element || skip) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [handleIntersection, threshold, rootMargin, skip]);

  useEffect(() => {
    if (triggerOnce && hasIntersected) {
      const element = elementRef.current;
      if (element) {
        // Disconnect observer after first intersection if triggerOnce is true
        const observer = new IntersectionObserver(() => {}, {
          threshold,
          rootMargin
        });
        observer.disconnect();
      }
    }
  }, [triggerOnce, hasIntersected, threshold, rootMargin]);

  return [
    elementRef,
    {
      isIntersecting,
      hasIntersected,
      entry
    }
  ];
}

export function useIntersectionObserverMultiple(
  options: UseIntersectionObserverOptions = {}
): [(element: HTMLElement | null) => void, IntersectionResult] {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = false,
    skip = false,
    onEnter,
    onExit
  } = options;

  const [elements, setElements] = useState<Set<HTMLElement>>(new Set());
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | undefined>();

  const addElement = useCallback((element: HTMLElement | null) => {
    if (element) {
      setElements(prev => new Set([...prev, element]));
    }
  }, []);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        setEntry(entry);
        setIsIntersecting(entry.isIntersecting);

        if (entry.isIntersecting) {
          if (!hasIntersected) {
            setHasIntersected(true);
          }
          onEnter?.();
        } else {
          onExit?.();
        }
      });
    },
    [hasIntersected, onEnter, onExit]
  );

  useEffect(() => {
    if (elements.size === 0 || skip) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    });

    elements.forEach(element => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [elements, handleIntersection, threshold, rootMargin, skip]);

  return [
    addElement,
    {
      isIntersecting,
      hasIntersected,
      entry
    }
  ];
}