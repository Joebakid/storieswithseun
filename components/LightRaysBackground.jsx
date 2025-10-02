"use client";
import dynamic from "next/dynamic";
const LightRays = dynamic(() => import("@/components/LightRays"), { ssr: false });

export default function LightRaysBackground() {
  return (
    <div className="fixed inset-0 -z-10 opacity-30"> {/** adjust opacity as you like */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#00ffff"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
        className="custom-rays"
      />
    </div>
  );
}
