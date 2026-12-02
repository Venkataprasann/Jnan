import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useFadeIn() {
  const location = useLocation();

  useEffect(() => {
    let observer = null;
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => el.classList.remove('visible'));

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );

      document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    }, 60);

    return () => {
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [location.pathname]);
}
