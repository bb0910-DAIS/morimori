import { useEffect, useState } from "react";

export default function TypingText({ text }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;

    const timer = setInterval(() => {
      i++;

      setDisplay(text.slice(0, i));

      if (i >= text.length) {
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <p className="mt-3 text-gray-700 leading-7">
      {display}
    </p>
  );
}