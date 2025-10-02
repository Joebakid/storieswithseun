"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const DEFAULT_ITEMS = [
  { label: "home", href: "/", ariaLabel: "Home", rotation: -8, hoverStyles: { bgColor: "#3b82f6", textColor: "#fff" } },
  { label: "about", href: "/about", ariaLabel: "About", rotation: 8, hoverStyles: { bgColor: "#10b981", textColor: "#fff" } },
  { label: "projects", href: "/projects", ariaLabel: "Projects", rotation: 8, hoverStyles: { bgColor: "#f59e0b", textColor: "#fff" } },
  { label: "blog", href: "/", ariaLabel: "Blog", rotation: 8, hoverStyles: { bgColor: "#ef4444", textColor: "#fff" } },
  { label: "contact", href: "/contact", ariaLabel: "Contact", rotation: -8, hoverStyles: { bgColor: "#8b5cf6", textColor: "#fff" } },
];

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = "Toggle menu",
  menuBg = "#fff",
  menuContentColor = "#111",
  useFixedPosition = true,
  items,
  animationEase = "back.out(1.5)",
  animationDuration = 0.5,
  staggerDelay = 0.12,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef(null);
  const bubblesRef = useRef([]);
  const labelRefs = useRef([]);

  const menuItems = items?.length ? items : DEFAULT_ITEMS;

  // lock page scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [isMenuOpen]);

  const containerClassName = [
    "bubble-menu",
    useFixedPosition ? "fixed" : "absolute",
    "left-0 right-0 top-4 sm:top-8",
    "flex items-center justify-between",
    "gap-4 px-4 sm:px-8",
    "pointer-events-none",
    "z-[1001]", // nav uses z-[1100], so nav stays on top
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleToggle = () => {
    const next = !isMenuOpen;
    if (next) setShowOverlay(true);
    setIsMenuOpen(next);
    onMenuClick?.(next);
  };

  // open/close animation
  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);
    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.set(overlay, { display: "flex" });
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.set(bubbles, { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.05, 0.05);
        const tl = gsap.timeline({ delay });
        tl.to(bubble, { scale: 1, duration: animationDuration, ease: animationEase });
        if (labels[i]) {
          tl.to(
            labels[i],
            { y: 0, autoAlpha: 1, duration: animationDuration, ease: "power3.out" },
            "-=" + animationDuration * 0.9
          );
        }
      });
    } else if (showOverlay) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.to(labels, { y: 24, autoAlpha: 0, duration: 0.2, ease: "power3.in" });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.2,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          setShowOverlay(false);
        },
      });
    }
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  // maintain rotation on desktop; flatten on mobile
  useEffect(() => {
    const handleResize = () => {
      if (!isMenuOpen) return;
      const bubbles = bubblesRef.current.filter(Boolean);
      const isDesktop = window.innerWidth >= 900;
      bubbles.forEach((bubble, i) => {
        const item = menuItems[i];
        if (bubble && item) {
          const rotation = isDesktop ? item.rotation ?? 0 : 0;
          gsap.set(bubble, { rotate: rotation });
        }
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMenuOpen, menuItems]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <style>{`
        .bubble-menu .menu-line {
          transition: transform 0.3s ease, opacity 0.3s ease;
          transform-origin: center;
        }
        .bubble-menu-items .pill-list .pill-col:nth-child(4):nth-last-child(2) { margin-left: calc(100% / 6); }
        .bubble-menu-items .pill-list .pill-col:nth-child(4):last-child { margin-left: calc(100% / 3); }

        @media (min-width: 900px) {
          .bubble-menu-items .pill-link { transform: rotate(var(--item-rot)); }
          .bubble-menu-items .pill-link:hover {
            transform: rotate(var(--item-rot)) scale(1.06);
            background: var(--hover-bg) !important;
            color: var(--hover-color) !important;
          }
          .bubble-menu-items .pill-link:active { transform: rotate(var(--item-rot)) scale(.94); }
        }

        /* tighter mobile */
        @media (max-width: 899px) {
          .bubble-menu-items { padding-top: 72px; align-items: flex-start; }
          .bubble-menu-items .pill-list { row-gap: 12px; }
          .bubble-menu-items .pill-list .pill-col { flex: 0 0 100% !important; margin-left: 0 !important; }
          .bubble-menu-items .pill-link {
            font-size: clamp(1rem, 3.2vw, 1.5rem);
            min-height: 64px !important;
            padding: 0.9rem 0;
            transform: none !important;
          }
          .bubble-menu-items .pill-link:hover {
            transform: scale(1.03) !important;
            background: var(--hover-bg); color: var(--hover-color);
          }
          .bubble-menu-items .pill-link:active { transform: scale(.96) !important; }
        }
      `}</style>

      <nav className={containerClassName} style={style} aria-label="Main navigation">
        {/* Logo chip */}
        <div
          className={[
            "bubble logo-bubble",
            "inline-flex items-center justify-center",
            "rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)]",
            "pointer-events-auto h-12 md:h-14 px-4 md:px-8 gap-2 will-change-transform",
          ].join(" ")}
          aria-label="Logo"
          style={{ background: menuBg, minHeight: "48px", borderRadius: "9999px" }}
        >
          <span className="logo-content inline-flex items-center justify-center w-[120px] h-full">
            {typeof logo === "string" ? (
              <img src={logo} alt="Logo" className="bubble-logo max-h-[60%] max-w-full object-contain block" />
            ) : (
              logo
            )}
          </span>
        </div>

        {/* Toggle chip */}
        <button
          type="button"
          className={[
            "bubble toggle-bubble menu-btn",
            isMenuOpen ? "open" : "",
            "inline-flex flex-col items-center justify-center",
            "rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)]",
            "pointer-events-auto w-12 h-12 md:w-14 md:h-14",
            "border-0 cursor-pointer p-0 will-change-transform",
          ].join(" ")}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-pressed={isMenuOpen}
          style={{ background: menuBg }}
        >
          <span
            className="menu-line block mx-auto rounded-[2px]"
            style={{
              width: 26,
              height: 2,
              background: menuContentColor,
              transform: isMenuOpen ? "translateY(4px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="menu-line short block mx-auto rounded-[2px]"
            style={{
              marginTop: "6px",
              width: 26,
              height: 2,
              background: menuContentColor,
              transform: isMenuOpen ? "translateY(-4px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </nav>

      {showOverlay && (
        <div
          ref={overlayRef}
          className="bubble-menu-items fixed inset-0 flex items-center justify-center pointer-events-none z-[1000]"
          aria-hidden={!isMenuOpen}
          style={{ background: "rgba(17,17,17,0.08)", backdropFilter: "blur(2px)" }}
        >
          <ul
            className="pill-list list-none m-0 px-6 w-full max-w-[1600px] mx-auto flex flex-wrap gap-x-0 gap-y-1 pointer-events-auto"
            role="menu"
            aria-label="Menu links"
          >
            {menuItems.map((item, idx) => (
              <li
                key={item.href ?? idx}
                role="none"
                className="pill-col flex justify-center items-stretch [flex:0_0_calc(100%/3)] box-border"
              >
                <Link
                  role="menuitem"
                  href={item.href}
                  aria-label={item.ariaLabel || item.label}
                  className="pill-link w-full rounded-[999px] no-underline bg-white text-inherit shadow-[0_4px_14px_rgba(0,0,0,0.10)] flex items-center justify-center relative transition-[background,color,transform] duration-300 ease-in-out box-border whitespace-nowrap overflow-hidden"
                  style={{
                    ["--item-rot"]: `${item.rotation ?? 0}deg`,
                    ["--pill-bg"]: menuBg,
                    ["--pill-color"]: menuContentColor,
                    ["--hover-bg"] : item.hoverStyles?.bgColor || "#f3f4f6",
                    ["--hover-color"] : item.hoverStyles?.textColor || menuContentColor,
                    background: "var(--pill-bg)",
                    color: "var(--pill-color)",
                    minHeight: "var(--pill-min-h, 160px)",
                    padding: "clamp(1.5rem, 3vw, 8rem) 0",
                    fontSize: "clamp(1.5rem, 4vw, 4rem)",
                    fontWeight: 400,
                    lineHeight: 1.2,
                    willChange: "transform",
                  }}
                  onClick={closeMenu}
                  ref={(el) => { if (el) bubblesRef.current[idx] = el; }}
                >
                  <span
                    className="pill-label inline-block"
                    style={{ willChange: "transform, opacity", height: "1.2em", lineHeight: 1.2 }}
                    ref={(el) => { if (el) labelRefs.current[idx] = el; }}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
