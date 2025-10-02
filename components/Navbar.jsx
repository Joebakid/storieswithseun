"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import BubbleMenu from "@/components/BubbleMenu";

const LightRays = dynamic(() => import("@/components/LightRays"), { ssr: false });

export default function Navbar() {
  const router = useRouter();
  const [isAuthed, setIsAuthed] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false); // track menu open

  const navRef = useRef(null);
  const shellRef = useRef(null);
  const raysRef = useRef(null);
  const titleRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    setIsAuthed(localStorage.getItem("sws_admin") === "true");
  }, []);

  // Add/remove HTML class to blur/dim page & lock scroll
  useEffect(() => {
    const html = document.documentElement;
    if (menuOpen) {
      html.classList.add("nav-dim");
    } else {
      html.classList.remove("nav-dim");
    }
  }, [menuOpen]);

  function signOut() {
    localStorage.removeItem("sws_admin");
    setIsAuthed(false);
    router.push("/");
  }

  // reveal animation
  useLayoutEffect(() => {
    if (!navRef.current) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const page = document.getElementById("pageContent");
    if (page) gsap.set(page, { autoAlpha: 0 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from(navRef.current, { y: -24, autoAlpha: 0, duration: reduce ? 0 : 0.5 });

      if (raysRef.current) {
        tl.fromTo(
          raysRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 0.35, duration: reduce ? 0 : 0.6, ease: "power1.out" },
          "-=0.35"
        );
      }
      if (shellRef.current) {
        tl.from(shellRef.current, { y: 8, autoAlpha: 0, duration: reduce ? 0 : 0.3 }, "-=0.35");
      }
      if (titleRef.current) {
        tl.from(titleRef.current, { y: 8, autoAlpha: 0, duration: reduce ? 0 : 0.25 }, "-=0.2");
      }
      if (rightRef.current) {
        const items = rightRef.current.querySelectorAll("a,button");
        tl.from(
          items,
          { y: 8, autoAlpha: 0, stagger: reduce ? 0 : 0.06, duration: reduce ? 0 : 0.25 },
          "-=0.2"
        );
      }
      if (page) tl.to(page, { autoAlpha: 1, duration: reduce ? 0 : 0.35 }, "-=0.1");
    }, navRef);

    return () => ctx.revert();
  }, []);

  const mobileItems = [
    { label: "home", href: "/", ariaLabel: "Home", rotation: -8, hoverStyles: { bgColor: "#3b82f6", textColor: "#fff" } },
    { label: "about", href: "/about", ariaLabel: "About", rotation: 8, hoverStyles: { bgColor: "#10b981", textColor: "#fff" } },
    { label: "blog", href: "/", ariaLabel: "Blog", rotation: 8, hoverStyles: { bgColor: "#ef4444", textColor: "#fff" } },
    { label: "projects", href: "/projects", ariaLabel: "Projects", rotation: 8, hoverStyles: { bgColor: "#f59e0b", textColor: "#fff" } },
    { label: "contact", href: "/contact", ariaLabel: "Contact", rotation: -8, hoverStyles: { bgColor: "#8b5cf6", textColor: "#fff" } },
  ];

  // Click overlay to close menu and also toggle BubbleMenu button for a smooth close
  const closeMenu = () => {
    setMenuOpen(false);
    // Optional: trigger BubbleMenu’s toggle for its internal state/animation
    const btn = document.querySelector(".bubble-menu .menu-btn");
    btn?.click();
  };

  return (
    <nav ref={navRef} className="sticky top-0 z-[1100] backdrop-blur">
      {/* Rays behind */}
      <div ref={raysRef} className="absolute inset-0 -z-10 pointer-events-none opacity-35">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.2}
          lightSpread={0.85}
          rayLength={1.1}
          followMouse
          mouseInfluence={0.1}
          noiseAmount={0.08}
          distortion={0.04}
          className="w-full h-full"
        />
      </div>

      {/* Desktop bar */}
      <div
        ref={shellRef}
        className="relative max-w-5xl mx-auto px-4 py-3 hidden sm:flex items-center bg-white/70 rounded-b-2xl"
      >
        <div className="flex-1" />
        <Link ref={titleRef} href="/" className="font-semibold text-center text-base sm:text-lg">
          storieswithseun
        </Link>
        <div ref={rightRef} className="flex-1 flex justify-end gap-3">
          <Link className="linkbtn" href="/">Home</Link>
          {isAuthed === null ? null : isAuthed ? (
            <>
              <Link className="linkbtn" href="/admin">Dashboard</Link>
              <button className="linkbtn" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <Link className="linkbtn" href="/admin/login">Admin</Link>
          )}
        </div>
      </div>

      {/* Mobile bubble menu */}
      <div className="sm:hidden">
        <BubbleMenu
          logo={<span style={{ fontWeight: 700 }}>SWS</span>}
          items={mobileItems}
          menuAriaLabel="Toggle navigation"
          menuBg="#ffffff"
          menuContentColor="#111111"
          useFixedPosition={true}
          animationEase="back.out(1.5)"
          animationDuration={0.5}
          staggerDelay={0.12}
          onMenuClick={setMenuOpen} // ← get open/close state
        />
      </div>

      {/* DIM/BLUR OVERLAY (sits under menu items but above content) */}
      {menuOpen && (
        <button
          aria-label="Close menu"
          onClick={closeMenu}
          className="fixed inset-0 z-[1000] bg-black/35 backdrop-blur-sm"
        />
      )}
    </nav>
  );
}
