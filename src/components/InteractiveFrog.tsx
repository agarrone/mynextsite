"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FrogEyes from "@/components/FrogEyes";
import FrogGreeting from "@/components/FrogGreeting";
import FrogTongue from "@/components/FrogTongue";
import {
  useAsleep,
  useReaction,
  useSurprise,
  useWink,
} from "@/components/useFrogMoods";
import { useGaze } from "@/components/useGaze";
import type { Lang } from "@/content/i18n";

type ClickState = "none" | "click1" | "click2" | "click3" | "annoyed";

const DEFAULT_IMAGES = [
  "/frog/default1.png",
  "/frog/default2.png",
  "/frog/default3.png",
  "/frog/default4.png",
];

const CLICK_IMAGES: Record<Exclude<ClickState, "none">, string> = {
  click1: "/frog/click1.png",
  click2: "/frog/click2.png",
  click3: "/frog/click3.png",
  annoyed: "/frog/annoyed.png",
};

const HOVER_IMAGE = "/frog/hover.png";
const ASLEEP_IMAGE = "/frog/asleep.png";
const SURPRISED_IMAGE = "/frog/surprised.png";
const EARS_IMAGE = "/frog/ears.png";
/** Only the closed eye, laid over the current image. */
const WINK_IMAGE = "/frog/wink.png";

export default function InteractiveFrog({
  label,
  lang,
}: {
  label: string;
  lang: Lang;
}) {
  const frogRef = useRef<HTMLDivElement>(null);
  const gaze = useGaze(frogRef);
  const asleep = useAsleep();
  const reaction = useReaction();
  const winking = useWink() || reaction === "wink";
  const surprised = useSurprise(frogRef);
  const [isHovered, setIsHovered] = useState(false);
  const [clickState, setClickState] = useState<ClickState>("none");
  const [defaultImageIndex, setDefaultImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDefaultImageIndex((prev) => (prev + 1) % DEFAULT_IMAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (clickState !== "annoyed") {
      return;
    }

    const timer = setTimeout(() => {
      setClickState("none");
    }, 5000);

    return () => clearTimeout(timer);
  }, [clickState]);

  const handleClick = () => {
    if (clickState === "annoyed") {
      return;
    }

    setClickState((prev) => {
      if (prev === "none") return "click1";
      if (prev === "click1") return "click2";
      if (prev === "click2") return "click3";
      return "annoyed";
    });
  };

  const currentImage = useMemo(() => {
    if (reaction === "sleep") return ASLEEP_IMAGE;
    if (reaction === "surprise") return SURPRISED_IMAGE;
    if (reaction === "ears") return EARS_IMAGE;
    if (reaction === "wink") return DEFAULT_IMAGES[defaultImageIndex];
    if (clickState !== "none") {
      return CLICK_IMAGES[clickState];
    }
    if (surprised) {
      return SURPRISED_IMAGE;
    }
    if (asleep) {
      return ASLEEP_IMAGE;
    }
    if (isHovered) {
      return HOVER_IMAGE;
    }
    return DEFAULT_IMAGES[defaultImageIndex];
  }, [reaction, clickState, surprised, asleep, isHovered, defaultImageIndex]);

  // These appear without warning, so they are loaded beforehand.
  useEffect(() => {
    for (const src of [SURPRISED_IMAGE, ASLEEP_IMAGE, EARS_IMAGE])
      new Image().src = src;
  }, []);

  const tilt = useMemo(() => {
    if (clickState === "click1") return "-3deg";
    if (clickState === "click2") return "3deg";
    if (clickState === "click3") return "0deg";
    if (clickState === "annoyed") return "0deg";
    return isHovered ? "3deg" : "0deg";
  }, [clickState, isHovered]);

  const isSpecialPose =
    currentImage === SURPRISED_IMAGE ||
    currentImage === ASLEEP_IMAGE ||
    currentImage === EARS_IMAGE;
  // Frowning or turned away, the frog no longer follows the mouse.
  const eyesFollow =
    !isSpecialPose && clickState !== "click3" && clickState !== "annoyed";
  const isResting = DEFAULT_IMAGES.includes(currentImage);

  return (
    <div
      ref={frogRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (clickState !== "annoyed") {
          setClickState("none");
        }
      }}
      onClick={handleClick}
      data-cuelume-tap
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{
        position: "relative",
        width: "80px",
        height: "80px",
        cursor: "pointer",
        transition: "transform 300ms",
        transform: `rotate(${tilt})`,
        WebkitTapHighlightColor: "transparent",
        WebkitTouchCallout: "none",
        userSelect: "none",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "60px",
          height: "60px",
        }}
      />
      <FrogGreeting lang={lang} />
      <div className="frog-pose absolute inset-0">
        <img
          src={currentImage}
          alt=""
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "80px",
            height: "80px",
            // What surrounds the frog in these poses would be cut by the circle.
            borderRadius: isSpecialPose ? 0 : "40px",
            objectFit: "cover",
            pointerEvents: "none",
          }}
        />
        {gaze && eyesFollow && (
          <FrogEyes gaze={gaze} raisedLid={currentImage === HOVER_IMAGE} />
        )}
        <img
          src={WINK_IMAGE}
          alt=""
          className="pointer-events-none absolute inset-0 h-20 w-20 max-w-none object-cover"
          style={{ visibility: winking && isResting ? "visible" : "hidden" }}
        />
      </div>
      <FrogTongue active={clickState === "none" && !isSpecialPose} />
    </div>
  );
}
