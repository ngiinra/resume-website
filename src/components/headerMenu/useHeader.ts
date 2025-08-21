import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import useIsMobileView from "../../hooks/useIsMobileView";

export default function useHeader() {
  const hoverBoxRef = useRef<HTMLDivElement>(null);
  const [isHeaderOpenInMobile, setIsHeaderOpenInMobile] =
    useState<Boolean>(false);
  const location = useLocation();
  const isMobileSize = useIsMobileView();

  useEffect(() => {
    setActiveLinkStyle(hoverBoxRef);
  }, []);

  useEffect(() => {
    console.log(location);
    if (isMobileSize) {
      setIsHeaderOpenInMobile(false);
    }
  }, [location.pathname, isMobileSize]);

  function handleMouseEnter(e: React.MouseEvent<HTMLAnchorElement>): void {
    const hoverBox = e.currentTarget.getBoundingClientRect();
    const menu = e.currentTarget.parentElement!.getBoundingClientRect();

    const box: HTMLDivElement | null = hoverBoxRef.current;
    if (box) {
      box.style.width = `${hoverBox.width}px`;
      box.style.height = `${hoverBox.height}px`;
      box.style.transform = `translate(${hoverBox.left - menu.left}px, ${
        hoverBox.top - menu.top
      }px)`;
      box.className = `opacity-100 absolute border-2 top-0 left-0 border-blue-400 bg-blue-400 rounded-lg transition-all duration-300 ease-in-out`;
    }
  }

  function handleMouseLeave() {
    setActiveLinkStyle(hoverBoxRef);
  }

  function handleMobileView(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsHeaderOpenInMobile((pre) => !pre);
  }

  return {
    handleMouseEnter,
    handleMouseLeave,
    handleMobileView,
    isHeaderOpenInMobile,
    setIsHeaderOpenInMobile,
    isMobileSize,
    hoverBoxRef,
  };
}

function setActiveLinkStyle(
  hoverBoxRef: React.RefObject<HTMLDivElement | null>
) {
  const parent = hoverBoxRef.current?.parentElement;
  if (!parent) return;

  const parentRect = parent.getBoundingClientRect();
  // پیدا کردن لینک فعال از طریق aria-current
  const activeLink = Array.from(parent.children).find(
    (child) => child.getAttribute("aria-current") === "page"
  );

  if (!activeLink) return;

  const rect = activeLink.getBoundingClientRect();
  const box = hoverBoxRef.current;

  if (box) {
    box.style.width = `${rect.width}px`;
    box.style.height = `${rect.height}px`;
    box.style.transform = `translate(${rect.left - parentRect.left}px, ${
      rect.top - parentRect.top
    }px)`;

    box.className =
      "opacity-100 absolute text-white border-2 top-0 left-0 border-blue-400 bg-blue-400 rounded-lg transition-all duration-300 ease-in-out";
  }
}
