"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Button, StatusButton } from "./buttons";

export function Header() {
  const [isActive, setNavActive] = useState(false);

  function handleClick() {
    setNavActive(!isActive);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("nav-active", isActive);
    return () => document.documentElement.classList.remove("nav-active");
  }, [isActive]);

  console.log(isActive);

  return (
    <div
      id="header"
      className="flex items-center justify-between p-8 sticky top-0 left-0"
    >
      <div
        className={clsx(
          "absolute w-screen h-dvh transition-opacity duration-600 ease-out top-0 left-0 z-5 bg-foreground opacity-0",
          {
            "opacity-40 pointer-events-auto": isActive,
            "opacity-0 pointer-events-none": !isActive,
          },
        )}
      ></div>

      <div
        id="#nav"
        className={clsx(
          "py-16 absolute w-screen h-screen sm:max-w-[402px] -translate-x-full  bg-foreground top-0 left-0 transition-transform duration-600 ease-out z-10 overscroll-contain overflow-y-auto flex flex-col gap-4",
          { "translate-x-0 ": isActive },
        )}
      >
        <div className="flex w-full justify-end px-8">
          <button onClick={handleClick}>
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#close-icon"></use>
            </svg>
          </button>
        </div>
        <div className="w-full grow-1 px-8 flex flex-col gap-4">
          <a
            onClick={handleClick}
            href="#root"
            className="flex gap-2 items-center"
          >
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#arrow-up-icon"></use>
            </svg>
            <span className="text-tan text-4xl">Back To Top</span>
          </a>
          <a
            onClick={handleClick}
            href="#design"
            className="flex gap-2 items-center"
          >
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#brush-icon"></use>
            </svg>
            <span className="text-tan text-4xl">My Designs</span>
          </a>
          <a
            onClick={handleClick}
            href="#projects"
            className="flex gap-2 items-center"
          >
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#code-icon"></use>
            </svg>
            <span className="text-tan text-4xl">My Projects</span>
          </a>
        </div>
        <div className="w-full px-8 flex items-center gap-2.5">
          <a href="#contact-form">
            <Button className="bg-tan" onClick={handleClick}>
              Contact Me
            </Button>
          </a>
          <a href="#">
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#instagram-icon"></use>
            </svg>
          </a>
          <a href="#">
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#linkedIn-icon"></use>
            </svg>
          </a>
          <a href="#">
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#github-icon"></use>
            </svg>
          </a>
          <a href="#">
            <svg
              className="w-8 h-8 fill-tan"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#whatsapp-icon"></use>
            </svg>
          </a>
        </div>
      </div>
      <button onClick={handleClick} className="z-2 ">
        <svg
          className="w-8 h-8 fill-darkred"
          role="presentation"
          aria-hidden="true"
        >
          <use href="/icons.svg#menu-icon"></use>
        </svg>
      </button>

      <a href="#contact-form">
        <StatusButton
          availability="available"
          className="bg-darkred text-background p-2.5"
        >
          Open To Work
        </StatusButton>
      </a>

      <div className="w-full h-[100px] absolute top-0 left-0 bg-linear-to-b/oklch -z-10 from-[#f7f7ff50] to-[#f7f7ff00] pointer-events-none backdrop-blur-sm"></div>
    </div>
  );
}

export function Footer() {
  return (
    <div className="flex items-center justify-center py-8 px-2.5 border-t border-darkred text-[#BDBDBD]">
      Copyright Liam Gonzales 2026 ©
    </div>
  );
}
