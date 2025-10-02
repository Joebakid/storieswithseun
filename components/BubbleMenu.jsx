"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const DEFAULT_ITEMS = [
  { label: "home",     href: "/",         ariaLabel: "Home",     rotation: -8, hoverStyles: { bgColor: "#3b82f6", textColor: "#ffffff" } },
  { label: "about",    href: "/about",    ariaLabel: "About",    rotation:  8, hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" } },
  { label: "blog",     href: "/",         ariaLabel: "Blog",     rotation:  8, hoverStyles: { bgColor: "#ef4444", textColor: "#ffffff" } },
  { label: "projects", href: "/projects", ariaLabel: "Projects", rotation:  8, hoverStyles: { bgColor: "#f59e0b", textColor: "#ffffff" } },
  { label: "contact",  href: "/contact",  ariaLabel: "Contact",  rotation: -8, hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" } },
];

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = "Toggle menu",
  menuBg = "#fff",
  menuContentColor = "#111",
  useFixedPosition = false,
  items,
  animationEase = "back.out(1.5)",
  animationDuration = 0.5,
  staggerDelay = 0.12,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef(null);
  const pillRefs = useRef([]);
  const labelRefs = useRef([]);

  const menuItems = items?.length ? items : DEFAULT_ITEMS;

  const toggle = () => {
    const next = !isOpen;
    if (next) setShowOverlay(true);
    setIsOpen(next);
    onMenuClick?.(next);
  };

  // GSAP in/out
  useEffect(() => {
    const overlay = overlayRef.current;
    const pills = pillRefs.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);
    if (!overlay || !pills.length) return;

    if (isOpen) {
      gsap.set(overlay, { display: "flex" });
      gsap.set(pills, { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      pills.forEach((el, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.03, 0.03);
        const tl = gsap.timeline({ delay });
        tl.to(el, { scale: 1, duration: animationDuration, ease: animationEase });
        if (labels[i]) {
          tl.to(
            labels[i],
            { y: 0, autoAlpha: 1, duration: animationDuration * 0.9, ease: "power3.out" },
            "-=" + animationDuration * 0.8
          );
        }
      });
    } else if (showOverlay) {
      gsap.to(labels, { y: 24, autoAlpha: 0, duration: 0.2, ease: "power3.in" });
      gsap.to(pills, {
        scale: 0,
        duration: 0.2,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          setShowOverlay(false);
        },
      });
    }
  }, [isOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  return (
    <>
      {/* Top bar with logo + toggle button */}
      <nav
        className={[
          "bubble-menu",
          useFixedPosition ? "fixed" : "absolute",
          "left-0 right-0 top-8",
          "flex items-center justify-between gap-4 px-4",
          "pointer-events-none",
          "z-[1001]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        <div
          className="pointer-events-auto rounded-full bg-white shadow px-4 h-12 md:h-14 flex items-center"
          aria-label="Logo"
          style={{ background: menuBg }}
        >
          <span className="inline-flex items-center justify-center w-[120px] h-full">
            {typeof logo === "string" ? (
              <img src={logo} alt="Logo" className="max-h-[60%] max-w-full object-contain block" />
            ) : (
              logo
            )}
          </span>
        </div>

        <button
          type="button"
          className={[
            "pointer-events-auto rounded-full bg-white shadow",
            "w-12 h-12 md:w-14 md:h-14",
            "flex flex-col items-center justify-center",
          ].join(" ")}
          onClick={toggle}
          aria-label={menuAriaLabel}
          aria-pressed={isOpen}
          style={{ background: menuBg }}
        >
          <span
            className="block rounded-[2px]"
            style={{
              width: 26,
              height: 2,
              background: menuContentColor,
              transform: isOpen ? "translateY(4px) rotate(45deg)" : "none",
              transition: "transform .3s ease",
            }}
          />
          <span
            className="block rounded-[2px] mt-[6px]"
            style={{
              width: 26,
              height: 2,
              background: menuContentColor,
              transform: isOpen ? "translateY(-4px) rotate(-45deg)" : "none",
              transition: "transform .3s ease",
            }}
          />
        </button>
      </nav>

      {/* Fullscreen menu */}
      {showOverlay && (
        <div
          ref={overlayRef}
          className={[
            useFixedPosition ? "fixed" : "absolute",
            "inset-0 z-[1000]",
            "flex items-start justify-center pt-24",
            "pointer-events-auto",
          ].join(" ")}
          aria-hidden={!isOpen}
        >
          <ul
            className="w-full max-w-[1200px] px-4 grid grid-cols-1 md:grid-cols-3 gap-4"
            role="menu"
            aria-label="Menu links"
          >
            {menuItems.map((item, idx) => (
              <li key={item.href ?? idx} role="none" className="flex">
                <a
                  role="menuitem"
                  href={item.href}
                  aria-label={item.ariaLabel || item.label}
                  className="group w-full rounded-full bg-white text-inherit shadow flex items-center justify-center transition-transform"
                  style={{
                    background: menuBg,
                    color: menuContentColor,
                    minHeight: "120px",
                    padding: "clamp(1.25rem, 2.5vw, 3rem)",
                    fontSize: "clamp(1.25rem, 3.5vw, 3rem)",
                    transform: `rotate(${typeof window !== "undefined" && window.innerWidth >= 900 ? item.rotation ?? 0 : 0}deg)`,
                  }}
                  ref={(el) => (pillRefs.current[idx] = el || undefined)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = item.hoverStyles?.bgColor || menuBg;
                    e.currentTarget.style.color = item.hoverStyles?.textColor || menuContentColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = menuBg;
                    e.currentTarget.style.color = menuContentColor;
                  }}
                >
                  <span
                    className="inline-block"
                    ref={(el) => (labelRefs.current[idx] = el || undefined)}
                    style={{ lineHeight: 1.1 }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
