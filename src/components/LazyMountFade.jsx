import { useEffect, useRef, useState } from "react";

export default function LazyMountFade({ children, duration = 600 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);   // mount
          setAnimate(true);     // fade-in
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        minHeight: !isVisible ? "60vh" : "auto", // IMPORTANT FIX
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0px)" : "translateY(40px)",
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
      }}
    >
      {isVisible && children}
    </div>
  );
}
