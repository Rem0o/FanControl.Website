import { ExternalLink } from "../reactComponents/links";
import Border from "../reactComponents/border";
import consts from "../common/consts";

const projects = [
  {
    name: "LibreHardwareMonitor",
    description: "Hardware monitoring and control at the foundation of Fan Control.",
    url: consts.urls.lhmGithubPageUrl
  },
  {
    name: "NvAPIWrapper",
    description: "A .NET wrapper for NVIDIA's NVAPI.",
    url: "https://github.com/falahati/NvAPIWrapper"
  },
  {
    name: "ADLXWrapper",
    description: "C# bindings for AMD's ADLX SDK.",
    url: "https://github.com/Rem0o/ADLXWrapper"
  },
  {
    name: "Material Design in XAML Toolkit",
    description: "Material Design controls and styling for WPF.",
    url: "https://github.com/MaterialDesignInXAML/MaterialDesignInXamlToolkit"
  }
];

export const AboutPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <div className="max-w-3xl text-left">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
          About
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-body-900 dark:text-white sm:text-5xl">
          About Fan Control
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-body-700 dark:text-body-300">
          Fan Control builds on the work of developers and projects across the
          community.
        </p>
      </div>

      <section className="mt-12 text-left">
        <h2 className="text-2xl font-bold text-body-900 dark:text-white">
          Powered by
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <Border as="article" key={project.url}>
              <h3 className="text-xl font-semibold text-body-900 dark:text-white">
                <ExternalLink
                  href={project.url}
                  className="text-primary-700 decoration-primary-400/60 underline-offset-4 transition-colors dark:text-primary-200"
                >
                  {project.name}
                </ExternalLink>
              </h3>
              <p className="mt-3 leading-relaxed text-body-700 dark:text-body-300">
                {project.description}
              </p>
            </Border>
          ))}
        </div>
      </section>
    </div>
  );
};
