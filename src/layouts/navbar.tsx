import type { HTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { SpinningLogo } from "../reactComponents/spinningLogo";
import { Icon } from "../reactComponents/icon";
import { icons } from "../common/icons";
import { useIsDarkMode } from "../common/hooks";

const links = [
  { url: "/", title: "Home" },
  //{ url: "/demo", title: "Demo" },
  { url: "/docs/", title: "Docs" },
  { url: "/about/", title: "About" }
];

const getPageTitle = (title?: string) => {
  if (title) {
    return `> ${title}`;
  }

  return "";
};

const NavBar = (
  props: HTMLAttributes<HTMLElement> & { pageTitle?: string }
) => {
  const { pageTitle, className, ...restOfProps } = props;
  const isDark = useIsDarkMode();
  const navRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const [showHomeBrand, setShowHomeBrand] = useState(false);

  useEffect(() => {
    if (pageTitle) return;

    const homeBrand = document.getElementById("home-brand");
    const nav = navRef.current;
    const brand = brandRef.current;
    if (!homeBrand || !nav || !brand) {
      setShowHomeBrand(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let brandVisible: boolean | undefined;
    const update = () => {
      frame = 0;
      const distance = homeBrand.getBoundingClientRect().bottom - nav.getBoundingClientRect().bottom;
      const progress = reducedMotion.matches
        ? Number(distance <= 0)
        : Math.max(0, Math.min(1, 1 - distance / 64));
      brand.style.opacity = String(progress);
      homeBrand.style.opacity = String(1 - progress);
      if (brandVisible !== (progress > 0)) {
        brandVisible = progress > 0;
        setShowHomeBrand(brandVisible);
      }
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      cancelAnimationFrame(frame);
      brand.style.removeProperty("opacity");
      homeBrand.style.removeProperty("opacity");
    };
  }, [pageTitle]);

  const hideBrand = !pageTitle && !showHomeBrand;

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;

    if (newDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  };

  return (
    <nav
      {...restOfProps}
      ref={navRef}
      className={twMerge(
        "glass border-body-200/50 dark:border-body-700/50 sticky top-0 z-30 flex w-full border-b text-body-900 shadow-md backdrop-blur-xl transition-all duration-300 dark:text-body-100",
        className
      )}
    >
      <div
        ref={brandRef}
        aria-hidden={hideBrand || undefined}
        className={twMerge(
          "m-1 ml-2 flex items-center justify-center transition-opacity duration-200 ease-out motion-reduce:transition-none sm:ml-3",
          hideBrand && "pointer-events-none opacity-0"
        )}
      >
        <a
          href={links[0].url}
          aria-label="Fan Control home"
          tabIndex={hideBrand ? -1 : undefined}
        >
          <SpinningLogo className="h-8 w-8 sm:h-10 sm:w-10" />
        </a>
        <div className="ml-2 text-sm font-semibold sm:ml-3 sm:text-base">
          <a
            href={links[0].url}
            className="transition-colors hover:text-primary-600 dark:hover:text-primary-400"
            tabIndex={hideBrand ? -1 : undefined}
          >
            Fan Control
          </a>
          {pageTitle && (
            <span className="hidden text-body-600 dark:text-body-400 min-[400px]:inline">
              {" "}
              {getPageTitle(pageTitle)}
            </span>
          )}
        </div>
      </div>
      <ul className="ml-auto mr-2 flex items-center justify-center">
        {links.map((link) => (
          <li key={link.title}>
            <a
              className="rounded-lg px-2 py-3 text-sm font-medium transition-all duration-200 hover:bg-primary-600/10 hover:text-primary-600 dark:hover:text-primary-400 sm:px-4 sm:text-base"
              href={link.url}
            >
              {link.title}
            </a>
          </li>
        ))}
        <li>
          <button
            onClick={toggleDarkMode}
            className="ml-2 cursor-pointer rounded-lg p-2 transition-all duration-200 hover:bg-primary-600/10 hover:text-primary-600 dark:hover:text-primary-400"
            aria-label="Toggle dark mode"
          >
            <Icon icon={isDark ? icons.sun : icons.moon} className="h-6 w-6" />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export { NavBar };
