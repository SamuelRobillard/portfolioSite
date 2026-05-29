import { useEffect, useState } from "react";

export function useScrollReveal() {
  const [visible, setVisible] = useState({
    info: false,
    projets: false,
    contact: false,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;

          if (!id) return;

          setVisible((prev) => {
            if (prev[id] === entry.isIntersecting) return prev;

            return {
              ...prev,
              [id]: entry.isIntersecting,
            };
          });
        });
      },
      {
        threshold: 0.2,
      }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return visible;
}