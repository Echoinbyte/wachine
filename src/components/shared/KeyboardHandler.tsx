"use client";

import { useEffect } from "react";

const KeyboardHandler = () => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "k") {
        event.preventDefault();
        window.open(
          "https://hackclub.slack.com/archives/C08SKC6P85V",
          "_blank"
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
};

export default KeyboardHandler;
