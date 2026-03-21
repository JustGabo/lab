"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = "192, 132, 252";
const MOBILE_BREAKPOINT = 768;

const cardData = [
  {
    color: "#060010",
    title: "AI-powered routing",
    description: "Describe your priorities, we optimize the rest.",
    label: "Smart",
    illustration: "chat",
  },
  {
    color: "#060010",
    title: "One dashboard",
    description: "Manage home or business from a single place.",
    label: "Control",
    illustration: "edit",
  },
  {
    color: "#060010",
    title: "Live insights",
    description: "See your network in real time.",
    label: "Visibility",
    illustration: "analytics",
  },
  {
    color: "#060010",
    title: "Safe changes",
    description: "Review before applying, rollback in one click.",
    label: "Confidence",
    illustration: "diff",
  },
  {
    color: "#060010",
    title: "Export & reports",
    description: "Human-readable, export-ready configs.",
    label: "Clarity",
    illustration: "code",
  },
  {
    color: "#060010",
    title: "Secure & private",
    description: "Your data stays yours. Never sell or share.",
    label: "Privacy",
    illustration: "lock",
  },
];

const CardIllustration: React.FC<{ type: string }> = ({ type }) => {
  if (type === "chat") {
    return (
      <div className="flex flex-1 items-center justify-center min-h-0 p-4">
        {/* <div className="w-fit h-[11vh] grid grid-cols-3 gap-5 relative">
          <div className="mt-5">
            <span className="w-6 block relative aspect-square rounded-full border" />
          </div>
          <div className="flex flex-col justify-between">
            <span className="w-6 block aspect-square rounded-full border" />
            <span className="w-6 block aspect-square rounded-full border" />
          </div>
          <div className="mt-5">
            <span className="w-6 block aspect-square rounded-full border" />
          </div>
        </div> */}
         <svg className="h-full max-h-28 w-full max-w-full text-fuchsia-400/50" viewBox="0 0 120 60" fill="none" preserveAspectRatio="xMidYMid meet">
          <circle cx="30" cy="30" r="10" stroke="currentColor" strokeWidth="2" fill="rgba(192,132,252,0.08)" />
          <circle cx="60" cy="20" r="12" stroke="currentColor" strokeWidth="2" fill="rgba(192,132,252,0.15)" />
          <circle cx="90" cy="30" r="10" stroke="currentColor" strokeWidth="2" fill="rgba(192,132,252,0.08)" />
          <circle cx="60" cy="45" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M40 30 L50 24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
          <path d="M70 24 L80 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
          <path d="M52 38 L68 42" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
          <path className="relative top-10" d="M60 22 L60 37" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.7" />
        </svg> 
      </div>
    );
  }
  if (type === "analytics") {
    return (
      <div className="flex flex-1 items-end justify-center gap-2 min-h-0 p-4 pb-4 h-full">
        {[0.5, 0.75, 0.55, 0.95, 0.65, 0.85, 0.6, 0.45, 0.85, 0.6, 0.45].map((
          h,
          i,
        ) => (
          <div
            key={i}
            className="flex-1 group min-w-[10px] hover:bg-fuchsia-500/50 relative transition-all duration-150 max-w-4 rounded-t bg-fuchsia-500/25 ring-1 ring-fuchsia-400/20"
            style={{ height: `${h * 100}%`, minHeight: 24 }}
          >
            <div className="absolute top-0 -left-[100%] z-50  w-40 h-20 bg-fuchsia-950 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-150" />
          </div>
        ))}
      </div>
    );
  }
  if (type === "edit") {
    return (
      <div className="flex flex-1 items-stretch justify-center gap-2 min-h-0 p-4">
        <div className="flex-1 max-w-16 rounded-xl bg-white/5 ring-1 ring-white/10 min-h-0" />
        <div className="flex-[1.2] max-w-20 rounded-xl bg-fuchsia-500/15 ring-1 ring-fuchsia-400/30 min-h-0" />
        <div className="flex-1 max-w-16 rounded-xl bg-white/5 ring-1 ring-white/10 min-h-0" />
      </div>
    );
  }
  if (type === "diff") {
    return (
      <div className="flex flex-1 items-center justify-center min-h-0">
        <div className="flex w-[40%] aspect-square items-center justify-center rounded-full bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20">
          <svg
            className="h-36 w-36 text-fuchsia-400/55"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
            />
          </svg>
        </div>
      </div>
    );
  }
  if (type === "code") {
    return (
      <div className="flex flex-1 items-center justify-center min-h-0">
        <div className="flex w-[30%] aspect-square items-center justify-center rounded-full bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20">
          <svg
            className="h-10 w-10 text-fuchsia-400/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
            />
            {/* <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 17.25L16.5 14.25M16.5 14.25L19.5 17.25M16.5 14.25V20.25" /> */}
          </svg>
        </div>
      </div>
    );
  }
  if (type === "lock") {
    return (
      <div className="flex flex-1 items-center justify-center min-h-0">
        <div className="group flex w-[30%] aspect-square cursor-default items-center justify-center rounded-full bg-fuchsia-500/10 ring-1 ring-fuchsia-400/20">
          <svg
            className="h-10 w-10 text-fuchsia-400/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Argolla: pata derecha → arco → pata izquierda. En hover acortamos la pata derecha con dashoffset */}
            <path
              className="transition-[stroke-dashoffset] duration-200 group-hover:[stroke-dashoffset:4]"
              style={{ strokeDasharray: 22 }}
              d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75"
            />
            {/* Cuerpo del candado */}
            <path
              d="M6.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
            />
          </svg>
        </div>
      </div>
    );
  }
  return null;
};

const createParticleElement = (
  x: number,
  y: number,
  color: string = DEFAULT_GLOW_COLOR,
): HTMLDivElement => {
  const el = document.createElement("div");
  el.className = "particle";
  el.style.cssText = `
    position: absolute; width: 4px; height: 4px; border-radius: 50%;
    background: rgba(${color}, 1); box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none; z-index: 100; left: ${x}px; top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75,
});

const updateCardGlowProperties = (
  card: HTMLElement,
  mouseX: number,
  mouseY: number,
  glow: number,
  radius: number,
) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;
  card.style.setProperty("--glow-x", `${relativeX}%`);
  card.style.setProperty("--glow-y", `${relativeY}%`);
  card.style.setProperty("--glow-intensity", glow.toString());
  card.style.setProperty("--glow-radius", `${radius}px`);
};

const ParticleCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  style?: React.CSSProperties;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}> = ({
  children,
  className = "",
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef<HTMLDivElement[]>([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;
    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from(
      { length: particleCount },
      () =>
        createParticleElement(
          Math.random() * width,
          Math.random() * height,
          glowColor,
        ),
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();
    particlesRef.current.forEach((particle) => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "back.in(1.7)",
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        },
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;
    if (!particlesInitialized.current) initializeParticles();
    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;
        const clone = particle.cloneNode(true) as HTMLDivElement;
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);
        gsap.fromTo(clone, { scale: 0, opacity: 0 }, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: "back.out(1.7)",
        });
        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }, index * 100);
      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 5,
          rotateY: 5,
          duration: 0.3,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
      if (enableMagnetism) {
        gsap.to(element, { x: 0, y: 0, duration: 0.3, ease: "power2.out" });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!enableTilt && !enableMagnetism) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }
      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.05;
        const magnetY = (y - centerY) * 0.05;
        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!clickEffect) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height),
      );
      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute; width: ${maxDistance * 2}px; height: ${
        maxDistance * 2
      }px; border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.4) 0%, rgba(${glowColor}, 0.2) 30%, transparent 70%);
        left: ${x - maxDistance}px; top: ${
        y - maxDistance
      }px; pointer-events: none; z-index: 1000;
      `;
      element.appendChild(ripple);
      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        },
      );
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("click", handleClick);
    return () => {
      isHoveredRef.current = false;
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("click", handleClick);
      clearAllParticles();
    };
  }, [
    animateParticles,
    clearAllParticles,
    disableAnimations,
    enableTilt,
    enableMagnetism,
    clickEffect,
    glowColor,
  ]);

  return (
    <div
      ref={cardRef}
      className={`${className} relative overflow-hidden`}
      style={{ ...style, position: "relative", overflow: "hidden" }}
    >
      {children}
    </div>
  );
};

const GlobalSpotlight: React.FC<{
  gridRef: React.RefObject<HTMLDivElement | null>;
  disableAnimations?: boolean;
  enabled?: boolean;
  spotlightRadius?: number;
  glowColor?: string;
}> = (
  {
    gridRef,
    disableAnimations = false,
    enabled = true,
    spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
    glowColor = DEFAULT_GLOW_COLOR,
  },
) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;
    const spotlight = document.createElement("div");
    spotlight.className = "global-spotlight";
    spotlight.style.cssText = `
      position: fixed; width: 800px; height: 800px; border-radius: 50%; pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.08) 15%, rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%, rgba(${glowColor}, 0.01) 65%, transparent 70%);
      z-index: 200; opacity: 0; transform: translate(-50%, -50%); mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;
      const section = gridRef.current.closest(".bento-section");
      const rect = section?.getBoundingClientRect();
      const mouseInside = rect && e.clientX >= rect.left &&
        e.clientX <= rect.right && e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      const cards = gridRef.current.querySelectorAll(".card");
      if (!mouseInside) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
        cards.forEach((card) =>
          (card as HTMLElement).style.setProperty("--glow-intensity", "0")
        );
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(
        spotlightRadius,
      );
      let minDistance = Infinity;

      cards.forEach((card) => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY) -
          Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);
        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) glowIntensity = 1;
        else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) /
            (fadeDistance - proximity);
        }

        updateCardGlowProperties(
          cardElement,
          e.clientX,
          e.clientY,
          glowIntensity,
          spotlightRadius,
        );
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      const targetOpacity = minDistance <= proximity
        ? 0.8
        : minDistance <= fadeDistance
        ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
        : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gridRef.current?.querySelectorAll(".card").forEach((card) =>
        (card as HTMLElement).style.setProperty("--glow-intensity", "0")
      );
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

  return null;
};

const BentoCardGrid: React.FC<{
  children: React.ReactNode;
  gridRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}> = ({ children, gridRef, className = "" }) => (
  <div
    className={`bento-section grid gap-2 p-3 max-w-[90rem] w-full select-none relative ${className}`
      .trim()}
    style={{ fontSize: "clamp(1rem, 0.9rem + 0.5vw, 1.5rem)" }}
    ref={gridRef}
  >
    {children}
  </div>
);

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return isMobile;
};

const MagicBento: React.FC<{
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  enableTilt?: boolean;
  glowColor?: string;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
  className?: string;
}> = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true,
  className = "",
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;

  return (
    <>
      <style>
        {`
          .bento-section { --glow-x: 50%; --glow-y: 50%; --glow-intensity: 0; --glow-radius: 200px; --glow-color: ${glowColor}; --border-color: #392e4e; --background-dark: #060010; }
          .card-responsive { grid-template-columns: 1fr; width: 90%; margin: 0 auto; padding: 0.5rem; }
          @media (min-width: 600px) { .card-responsive { grid-template-columns: repeat(2, 1fr); } }
          @media (min-width: 1024px) {
            .card-responsive { grid-template-columns: repeat(4, 1fr); }
            .card-responsive .card:nth-child(3) { grid-column: span 2; grid-row: span 2; }
            .card-responsive .card:nth-child(4) { grid-column: 1 / span 2; grid-row: 2 / span 2; }
            .card-responsive .card:nth-child(6) { grid-column: 4; grid-row: 3; }
          }
          .card--border-glow::after {
            content: ''; position: absolute; inset: 0; padding: 6px;
            background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
              rgba(${glowColor}, calc(var(--glow-intensity) * 0.8)) 0%, rgba(${glowColor}, calc(var(--glow-intensity) * 0.4)) 30%, transparent 60%);
            border-radius: inherit;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor; mask-composite: exclude;
            pointer-events: none; z-index: 1;
          }
          .text-clamp-1 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1; overflow: hidden; }
          .text-clamp-2 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
          @media (max-width: 599px) { .card-responsive { grid-template-columns: 1fr; width: 90%; margin: 0 auto; } .card-responsive .card { width: 100%; min-height: 180px; } }
        `}
      </style>

      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisableAnimations}
          enabled={enableSpotlight}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}

      <BentoCardGrid gridRef={gridRef} className={className}>
        <div className="card-responsive grid gap-2">
          {cardData.map((card, index) => {
            const baseClassName =
              `card flex flex-col justify-between relative aspect-[4/3] min-h-[200px] w-full max-w-full p-5 rounded-[20px] border border-solid font-light overflow-hidden transition-colors duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)] ${
                enableBorderGlow ? "card--border-glow" : ""
              }`;
            const cardStyle: React.CSSProperties = {
              backgroundColor: card.color || "#060010",
              borderColor: "var(--border-color)",
              color: "white",
              ["--glow-x" as string]: "50%",
              ["--glow-y" as string]: "50%",
              ["--glow-intensity" as string]: "0",
              ["--glow-radius" as string]: "200px",
            };

            if (enableStars) {
              return (
                <ParticleCard
                  key={index}
                  className={baseClassName}
                  style={cardStyle}
                  disableAnimations={shouldDisableAnimations}
                  particleCount={particleCount}
                  glowColor={glowColor}
                  enableTilt={enableTilt}
                  clickEffect={clickEffect}
                  enableMagnetism={enableMagnetism}
                >
                  <div className="card__header flex justify-between gap-3 relative text-white mb-2">
                    <span className="card__label text-base">{card.label}</span>
                  </div>
                  {card.illustration && (
                    <CardIllustration type={card.illustration} />
                  )}
                  <div className="card__content flex flex-col relative text-white mt-2 shrink-0">
                    <h3
                      className={`card__title font-normal text-base m-0 mb-1 ${
                        textAutoHide ? "text-clamp-1" : ""
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`card__description text-xs leading-5 opacity-90 ${
                        textAutoHide ? "text-clamp-2" : ""
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </ParticleCard>
              );
            }

            return (
              <div key={index} className={baseClassName} style={cardStyle}>
                <div className="card__header flex justify-between gap-3 relative text-white mb-2">
                  <span className="card__label text-base">{card.label}</span>
                </div>
                {card.illustration && (
                  <CardIllustration type={card.illustration} />
                )}
                <div className="card__content flex flex-col relative text-white mt-2 shrink-0">
                  <h3
                    className={`card__title font-normal text-base m-0 mb-1 ${
                      textAutoHide ? "text-clamp-1" : ""
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`card__description text-xs leading-5 opacity-90 ${
                      textAutoHide ? "text-clamp-2" : ""
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </BentoCardGrid>
    </>
  );
};

export default MagicBento;
