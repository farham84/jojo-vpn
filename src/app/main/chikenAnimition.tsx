'use client'

import React, { useEffect, useState } from "react";
import Lottie from "react-lottie";

export default function ChickenAnimation() {
  const [animationData, setAnimationData] = useState<any>(null);

  useEffect(() => {
    fetch("/Chicken-eating-worms.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data));
  }, []);

  if (!animationData) return null;

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="fixed top-80 left-55 w-40 h-40 z-50 max-[1300px]:hidden">
      <Lottie options={defaultOptions} height={370} width={370} />
    </div>
  );
}
