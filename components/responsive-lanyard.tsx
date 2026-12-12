"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => null,
});

interface ResponsiveLanyardProps {
  variant: "desktop" | "mobile";
}

export function ResponsiveLanyard({ variant }: ResponsiveLanyardProps) {
  const [shouldRender, setShouldRender] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      const isDesktop = window.innerWidth >= 1024;
      setShouldRender(variant === "desktop" ? isDesktop : !isDesktop);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [variant]);

  if (!shouldRender) return null;

  if (variant === "desktop") {
    return (
      <Lanyard
        frontImage="/image/lanyard-card.jpg"
        backImage="/image/logo.png"
        backLines={["07719776307", "07510278487"]}
        backTelegram="@hamasha027"
        imageFit="cover"
        finish="glossy"
        metal="silver"
        strapColor="#111111"
        cardColor="#ffffff"
        anchor="right"
        cornerRadius={0.35}
        size={0.56}
        strapLength={0.42}
        interactive
        intro
      />
    );
  }

  return (
    <Lanyard
      frontImage="/image/lanyard-card.jpg"
      backImage="/image/logo.png"
      backLines={["07719776307", "07510278487"]}
      backTelegram="@hamasha027"
      imageFit="cover"
      finish="glossy"
      metal="silver"
      strapColor="#111111"
      cardColor="#ffffff"
      anchor="center"
      cornerRadius={0.35}
      size={0.34}
      strapLength={0}
      elasticity={0.3}
      interactive
      intro
    />
  );
}
