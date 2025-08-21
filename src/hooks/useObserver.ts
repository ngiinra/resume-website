import { useEffect, useRef, useState } from "react";

export default function useObsserver(){
    const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true); // فعال شدن انیمیشن
          observer.disconnect(); // فقط یکبار فعال بشه
        }
      },
      { threshold: 0.5 } // ۵۰٪ عنصر داخل viewport باشه
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return {ref,isVisible};
}