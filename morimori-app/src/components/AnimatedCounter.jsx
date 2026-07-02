import { useEffect, useState } from "react";

export default function AnimatedCounter({ target }) {

  const [count, setCount] = useState(0);

  useEffect(() => {

    let start = 0;

    const timer = setInterval(() => {

      start += 2;

      if (start >= target) {
        start = target;
        clearInterval(timer);
      }

      setCount(start);

    }, 30);

    return () => clearInterval(timer);

  }, [target]);

  return (
    <span className="font-bold text-green-700">
      {count}%
    </span>
  );

}