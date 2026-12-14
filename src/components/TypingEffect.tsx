"use client";

import { useEffect, useState } from "react";

export default function TypingText({
  text,
  speed = 80,
  pause = 2000,
}: {
  text: string;
  speed?: number;
  pause?: number;
}) {
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let i = 0;
    let timeout: NodeJS.Timeout | undefined;

    const type = () => {
      if (!isDeleting) {
        // typing forward
        if (i <= text.length) {
          setDisplayed(text.slice(0, i));
          i++;
          timeout = setTimeout(type, speed);
        } else {
          // pause before deleting
          timeout = setTimeout(() => {
            setIsDeleting(true);
            type();
          }, pause);
        }
      } else {
        // deleting
        if (i >= 0) {
          setDisplayed(text.slice(0, i));
          i--;
          timeout = setTimeout(type, speed / 2);
        } else {
          setIsDeleting(false);
          timeout = setTimeout(type, speed);
        }
      }
    };

    type();

    return () => clearTimeout(timeout);
  }, [text, speed, pause, isDeleting]);

  return (
    <p className="mt-4 text-secondary font-primary text-2xl md:text-3xl font-medium">
      {displayed}
      <span className="animate-pulse">|</span>
    </p>
  );
}
