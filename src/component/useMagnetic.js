import { useEffect } from "react";

export function useMagnetic() {
  useEffect(() => {
    const magnets = document.querySelectorAll('[data-magnetic="true"]');

    magnets.forEach((magnet) => {
      magnet.addEventListener("mousemove", moveMagnet);
      magnet.addEventListener("mouseleave", resetMagnet);
    });

    function moveMagnet(e) {
      const magnet = e.currentTarget;
      const rect = magnet.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      magnet.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    }

    function resetMagnet(e) {
      e.currentTarget.style.transform = "translate(0px, 0px)";
    }

    return () => {
      magnets.forEach((magnet) => {
        magnet.removeEventListener("mousemove", moveMagnet);
        magnet.removeEventListener("mouseleave", resetMagnet);
      });
    };
  }, []);
}