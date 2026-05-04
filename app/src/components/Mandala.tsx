import { useEffect, useRef } from "react";

export default function Mandala() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = sectionRef.current;
    if (!wrapper) return;

    let currentRotation = 0;
    let rafId = 0;

    const updateRotation = () => {
      currentRotation *= 0.95;
      wrapper.style.setProperty("--rz", `${currentRotation}deg`);
      rafId = requestAnimationFrame(updateRotation);
    };
    rafId = requestAnimationFrame(updateRotation);

    const handleScroll = () => {
      const velocity = (window.scrollY || 0) * 0.05;
      const targetRotation = Math.max(-20, Math.min(20, velocity));
      const rotationVector = targetRotation - currentRotation;
      const friction = Math.abs(rotationVector) < 0.5 ? 1 : 0.7;
      currentRotation += rotationVector * friction;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="mandala-section" ref={sectionRef}>
      <div className="mandala-wrapper">
        <div className="mandala">
          <figure className="mandala-1">
            <figure className="mandala-2">
              <figure className="mandala-3">
                <figure className="mandala-4">
                  <figure className="mandala-5">
                    <figure className="mandala-6">
                      <figure className="mandala-7">
                        <figure className="mandala-8">
                          <figure className="mandala-9">
                            <figure className="mandala-10" />
                          </figure>
                        </figure>
                      </figure>
                    </figure>
                  </figure>
                </figure>
              </figure>
            </figure>
          </figure>
        </div>
      </div>
    </div>
  );
}
