import React, { useEffect, useRef, useState, type JSX } from "react";
import { twMerge } from "tailwind-merge";
import {
  mixSensor,
  timeAverage,
  fileSensor,
  offsetSensor
} from "../reactComponents/docs/customSensors";
import type { DocSection } from "../reactComponents/docs/docSection";
import {
  graph,
  linear,
  mix,
  trigger,
  flat,
  sync,
  auto,
  rpmMode
} from "../reactComponents/docs/fanCurves";
import { SmallIcon } from "../reactComponents/icon";
import { NiceHeader } from "../reactComponents/niceHeader";
import "./../styles/docs.css";
import { PageHeader } from "../reactComponents/pageHeader";
import { calibration, curvesAndManualControl, speedPairing } from "../reactComponents/docs/control";
import { amd, nvidia } from "../reactComponents/docs/gpu";

const c: DocSection = {
  key: "-c --config",
  render: () => {
    return (
      <div>
        <div>Usage: FanControl.exe -c yourConfig.json</div>
        <div>
          Start using the specified config, or change the config if the software
          is already running.
        </div>
      </div>
    );
  }
};

const w: DocSection = {
  key: "-w --window",
  render: () => {
    return <>Force the UI window to open, override the minimize option.</>;
  }
};

const m: DocSection = {
  key: "-m --minimized",
  render: () => {
    return (
      <>
        Force the program to be minimized, even if an error occurred at launch.
      </>
    );
  }
};

const r: DocSection = {
  key: "-r --refresh",
  render: () => {
    return <>Force the program to refresh its sensors.</>;
  }
};

const e: DocSection = {
  key: "-e --exit",
  render: () => {
    return <>Force the currently running instance to exit.</>;
  }
};

const sc: DocSection = {
  key: "-sc --service-client",
  render: () => {
    return <>Force the program to run as a service client.</>;
  }
};

const controlSections: DocSection[] = [curvesAndManualControl, speedPairing, calibration];

const gpuSections: DocSection[] = [nvidia, amd];

const fanCurveSections: DocSection[] = [
  rpmMode,
  linear,
  graph,
  mix,
  trigger,
  flat,
  sync,
  auto
];

const customSensorSections: DocSection[] = [
  timeAverage,
  mixSensor,
  fileSensor,
  offsetSensor
];

const commandLineArgumentSections: DocSection[] = [c, w, m, r, e, sc];

const ScrollToSection = (
  refs: React.RefObject<Map<string, HTMLElement | null>>,
  key: string
) => {
  const htmlItem = refs.current.get(key);
  if (htmlItem) {
    const top = htmlItem.getBoundingClientRect().top + window.pageYOffset - 75;
    window.scrollTo({ top: top, behavior: "smooth" });
  }
};

const SideBarDocSection = (section: DocSection, onClick: () => void) => {
  return (
    <li key={section.key}>
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm text-body-700 hover:bg-body-200 dark:text-body-300 dark:hover:bg-body-800"
      >
        {section.icon
          ? <SmallIcon icon={section.icon} className="h-4 w-4 shrink-0" />
          : <span aria-hidden="true" className="h-4 w-4 shrink-0" />}
        <span>{section.key}</span>
      </button>
    </li>
  );
};

const DocSectionComponent = (
  section: DocSection,
  refs: React.RefObject<Map<string, HTMLElement | null>>
): JSX.Element => (
  <section
    id={section.key}
    key={section.key}
    className="scroll-mt-24"
    ref={(el) => {
      refs.current.set(section.key, el);
    }}
  >
    <NiceHeader icon={section.icon} text={section.key}></NiceHeader>
    {section.render()}
  </section>
);

const DocSidebarHeader = ({
  text,
  onClick
}: {
  text: string;
  onClick: () => void;
}) => (
  <h3 className="mb-1">
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-lg px-3 py-1.5 text-left text-xs font-bold uppercase tracking-wider text-body-600 hover:bg-body-200 dark:text-body-400 dark:hover:bg-body-800"
    >
      {text}
    </button>
  </h3>
);

const DocHeader = ({
  text,
  refs
}: {
  refs: React.RefObject<Map<string, HTMLElement | null>>;
  text: string;
}) => {
  return (
    <h2
      ref={(el) => {
        refs.current.set(text, el);
      }}
      className="border-t border-body-200 pt-8 text-left text-2xl font-bold text-body-900 dark:border-body-700 dark:text-white sm:text-3xl"
    >
      {text}
    </h2>
  );
};

export const DocsPage = () => {
  const refs = useRef(new Map<string, HTMLElement>());
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-w-0">
      <button
        ref={menuButtonRef}
        onClick={() => setMobileMenuOpen(true)}
        className={twMerge(
          "fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-lg border border-body-300 bg-white px-4 py-2 text-sm font-semibold text-body-900 shadow-lg hover:bg-body-100 dark:border-body-600 dark:bg-body-800 dark:text-white dark:hover:bg-body-700 lg:hidden",
          mobileMenuOpen ? "hidden" : ""
        )}
        aria-controls="docs-menu"
        aria-expanded={mobileMenuOpen}
      >
        <span aria-hidden="true" className="flex flex-col gap-1">
          <span className="h-0.5 w-4 bg-current" />
          <span className="h-0.5 w-4 bg-current" />
          <span className="h-0.5 w-4 bg-current" />
        </span>
        Contents
      </button>

      <button
        type="button"
        className={twMerge(
          "fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden",
          mobileMenuOpen ? "opacity-100" : "invisible pointer-events-none opacity-0"
        )}
        aria-label="Close documentation menu"
        tabIndex={mobileMenuOpen ? 0 : -1}
        onClick={() => setMobileMenuOpen(false)}
      />

      <nav
        id="docs-menu"
        aria-label="Documentation contents"
        className={twMerge(
          "docs-sidebar fixed left-0 top-0 z-50 h-screen w-64 max-w-[85vw] overflow-y-auto border-r border-body-200 bg-body-100 px-3 py-5 transition-transform dark:border-body-700 dark:bg-body-950",
          "lg:sticky lg:top-[52px] lg:z-20 lg:h-[calc(100vh-52px)] lg:shrink-0",
          mobileMenuOpen ? "visible translate-x-0" : "invisible -translate-x-full lg:visible lg:translate-x-0"
        )}
      >
        <div className="flex flex-col">
          <button
            ref={closeButtonRef}
            onClick={() => setMobileMenuOpen(false)}
            className="mb-4 flex h-9 w-9 items-center justify-center self-end rounded-lg text-body-700 hover:bg-body-200 dark:text-body-200 dark:hover:bg-body-800 lg:hidden"
            aria-label="Close documentation menu"
          >
            <span className="absolute h-0.5 w-6 rotate-45 bg-body-900 dark:bg-body-100"></span>
            <span className="absolute h-0.5 w-6 -rotate-45 bg-body-900 dark:bg-body-100"></span>
          </button>

          <DocSidebarHeader
            text="Control"
            onClick={() => {
              ScrollToSection(refs, "Control");
              setMobileMenuOpen(false);
            }}
          />

          <ul className="mb-5 mr-5">
            {controlSections.map((s) =>
              SideBarDocSection(s, () => {
                ScrollToSection(refs, s.key);
                setMobileMenuOpen(false);
              })
            )}
          </ul>

          <DocSidebarHeader
            text="GPU"
            onClick={() => {
              ScrollToSection(refs, "GPU");
              setMobileMenuOpen(false);
            }}
          />

          <ul className="mb-5 mr-5">
            {gpuSections.map((s) =>
              SideBarDocSection(s, () => {
                ScrollToSection(refs, s.key);
                setMobileMenuOpen(false);
              })
            )}
          </ul>

          <DocSidebarHeader
            text="Fan Curves"
            onClick={() => {
              ScrollToSection(refs, "Fan Curves");
              setMobileMenuOpen(false);
            }}
          />

          <ul className="mb-5 mr-5">
            {fanCurveSections.map((s) =>
              SideBarDocSection(s, () => {
                ScrollToSection(refs, s.key);
                setMobileMenuOpen(false);
              })
            )}
          </ul>

          <DocSidebarHeader
            text="Custom Sensors"
            onClick={() => {
              ScrollToSection(refs, "Custom Sensors");
              setMobileMenuOpen(false);
            }}
          />
          <ul className="mb-5 mr-5">
            {customSensorSections.map((s) =>
              SideBarDocSection(s, () => {
                ScrollToSection(refs, s.key);
                setMobileMenuOpen(false);
              })
            )}
          </ul>

          <DocSidebarHeader
            text="Command Line Arguments"
            onClick={() => {
              ScrollToSection(refs, "Command Line Arguments");
              setMobileMenuOpen(false);
            }}
          />
          <ul className="mb-5 mr-5">
            {commandLineArgumentSections.map((s) =>
              SideBarDocSection(s, () => {
                ScrollToSection(refs, s.key);
                setMobileMenuOpen(false);
              })
            )}
          </ul>
        </div>
      </nav>

      <div className="docs min-w-0 flex-1 px-6 pb-20 pt-12 text-body-700 sm:px-8 lg:px-12 lg:pt-14 dark:text-body-300">
        <div className="mx-auto max-w-3xl space-y-14">
          <PageHeader children="Documentation" />

          <DocHeader text="Control" refs={refs} />
          {controlSections.map((s) => DocSectionComponent(s, refs))}

          <DocHeader text="GPU" refs={refs} />
          {gpuSections.map((s) => DocSectionComponent(s, refs))}

          <DocHeader text="Fan Curves" refs={refs} />
          {fanCurveSections.map((s) => DocSectionComponent(s, refs))}

          <DocHeader text="Custom Sensors" refs={refs} />
          {customSensorSections.map((s) => DocSectionComponent(s, refs))}

          <DocHeader text="Command Line Arguments" refs={refs} />
          {commandLineArgumentSections.map((s) => DocSectionComponent(s, refs))}
        </div>
      </div>
    </div>
  );
};
