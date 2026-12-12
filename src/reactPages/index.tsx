import { useState } from "react";
import consts from "../common/consts";
import { icons } from "../common/icons";
import { useIsDarkMode } from "../common/hooks";
import { ArticleReference } from "../reactComponents/articles/articlesReference";
import { articles } from "../reactComponents/articles/articles";
import { DemoMixFanCurveCard } from "../reactComponents/demo/demoMixFanCurveCard";
import { DonationModal } from "../reactComponents/donationModal";
import { DownloadButton } from "../reactComponents/downloadButton";
import { DownloadModal } from "../reactComponents/downloadModal";
import { SmallIcon } from "../reactComponents/icon";
import Border from "../reactComponents/border";
import { ExternalLink, TrackedExternalLink } from "../reactComponents/links";
import { versionInfo } from "../reactComponents/services/versionService";
import { SpinningLogo } from "../reactComponents/spinningLogo";

export const IndexPage = () => {
  const isDarkMode = useIsDarkMode();
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  return (
    <div className="overflow-hidden">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="max-w-xl text-left">
          <div id="home-brand" className="mb-6 flex flex-wrap items-center gap-x-3 transition-opacity duration-200 ease-out motion-reduce:transition-none">
            <div className="flex items-center gap-2 text-xl font-bold text-body-900 dark:text-white">
              <SpinningLogo
                aria-hidden="true"
                initialSpinHoldDuration={3.05}
                className="h-7 w-7"
              />
              <span>Fan Control</span>
            </div>
            <span className="text-sm text-body-600 dark:text-body-400">
              for Windows
            </span>
          </div>
          <h1
            aria-label="Your fans. Your cooling. Your quiet. Your way."
            className="text-4xl font-bold tracking-tight text-body-900 dark:text-white min-[400px]:text-5xl sm:text-6xl"
          >
            <span aria-hidden="true">
              <span className="block">Your fans.</span>
              <span className="hero-headline-cycle text-primary-600 dark:text-primary-200">
                <span className="hero-headline-cooling">Your cooling.</span>
                <span className="hero-headline-quiet">Your quiet.</span>
                <span className="hero-headline-way">Your way.</span>
              </span>
            </span>
          </h1>
          <p className="mt-6 text-lg font-semibold text-body-800 dark:text-body-100">
            Lean. Bloat-free. Deeply customizable.
          </p>
          <p className="mt-1 text-body-600 dark:text-body-400">
            It&apos;s all in the name, really.
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-body-700 dark:text-body-300 sm:text-xl">
            Control your cooling, all in one place.
            Combine sensors and fan curves as building blocks for your own
            cooling logic, balancing temperature and noise.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <DownloadButton
              version={versionInfo.Number}
              onClick={() => setShowDownloadModal(true)}
            />
            <TrackedExternalLink
              href={consts.urls.githubPageUrl}
              className="flex min-h-16 items-center justify-center gap-2 rounded-xl border border-body-400 px-5 font-semibold text-body-800 no-underline hover:border-primary-600 dark:border-body-600 dark:text-body-100 dark:hover:border-primary-300"
            >
              <SmallIcon icon={icons.github} />
              GitHub
            </TrackedExternalLink>
          </div>
          <p className="mt-5 text-sm text-body-600 dark:text-body-400">
            Releases, feedback and support live on GitHub.
          </p>
          <a
            href="#mix-demo"
            className="mt-4 inline-block font-semibold text-body-700 underline decoration-body-400 underline-offset-4 hover:text-primary-600 dark:text-body-200 dark:hover:text-primary-200"
          >
            See how it works
          </a>
        </div>

        <div className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-body-300 bg-body-900 shadow-xl dark:border-body-700">
            <img
              className="block h-auto w-full"
              width={1037}
              src={`assets/main_${isDarkMode ? "dark" : "light"}.png`}
              alt="Fan Control interface showing fan controls, speeds and curves"
            />
          </div>
          <p className="mt-3 text-right text-xs text-body-500 dark:text-body-400">
            The real app. Your setup will look different.
          </p>
        </div>
      </section>

      <section
        id="mix-demo"
        className="scroll-mt-20 border-y border-body-200 bg-white/70 px-4 py-20 dark:border-body-800 dark:bg-body-900/70 sm:px-8"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-xl text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
              The original &quot;missing&quot; feature
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-body-900 dark:text-white sm:text-4xl">
              One fan. More than one temperature.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-body-700 dark:text-body-300">
              Gaming heats up your GPU. Other workloads heat up your CPU. With
              a Mix curve, your case fans can respond to both instead of
              watching just one.
            </p>
            <p className="mt-4 leading-relaxed text-body-600 dark:text-body-400">
              Choose the highest, lowest or average output of multiple curves.
              Try changing the function or adding a curve in the interactive
              demo.
            </p>
            <a
              href="/docs/"
              className="mt-6 inline-block font-semibold text-primary-600 underline underline-offset-4 hover:text-primary-700 dark:text-primary-200 dark:hover:text-white"
            >
              Explore the documentation
            </a>
          </div>
          <div className="rounded-2xl border border-body-200 bg-body-100 p-2 dark:border-body-700 dark:bg-body-950 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 text-left">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-300">
                  Interactive demo
                </p>
                <p className="mt-1 text-sm text-body-600 dark:text-body-400">
                  Simulated values update every second.
                </p>
              </div>
            </div>
            <div className="mx-auto w-fit">
              <DemoMixFanCurveCard />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl text-left">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
            Focused by design
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-body-900 dark:text-white sm:text-4xl">
            Simple where it can be. Detailed where it counts.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "CPU, GPU and case fans",
              description:
                "Yup, that's covered. Say goodbye to juggling separate software. Bring fan and pump controls from your motherboard, GPU, AIO and third-party controllers together, and treat cooling and noise as a system-wide concern."
            },
            {
              title: "Tinkerers rejoice",
              description:
                "Seven fan curve types, four custom sensor types and ALL the parameters: RPM calibration, avoid zones, response time, hysteresis, step up, step down... Fine-tune to your heart's desire."
            },
            {
              title: "And everything else",
              description:
                "Guided setup gets you started. Save multiple configurations, pick a theme and keep an eye on temperatures from your system tray."
            }
          ].map((feature) => (
            <Border as="article" key={feature.title}>
              <h3 className="text-xl font-semibold text-body-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-body-700 dark:text-body-300">
                {feature.description}
              </p>
            </Border>
          ))}
        </div>
        <p className="mt-6 text-left text-sm leading-relaxed text-body-600 dark:text-body-400">
          Hardware support varies by device. Fan Control uses an open-source
          backend based on{" "}
          <ExternalLink href={consts.urls.lhmGithubPageUrl}>
            LibreHardwareMonitor
          </ExternalLink>
          {" "}and can be extended with{" "}
          <TrackedExternalLink href={consts.urls.pluginListUrl}>
            community plugins
          </TrackedExternalLink>
          .
        </p>
      </section>

      <section className="border-y border-body-200 bg-white/70 px-6 py-20 dark:border-body-800 dark:bg-body-900/70 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div className="text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
              The story
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-body-900 dark:text-white sm:text-4xl">
              Built for my PC.
              <br />
              Shared with yours.
            </h2>
            <p className="mt-5 font-semibold text-body-700 dark:text-body-300">
              — Rémi, creator of Fan Control
            </p>
          </div>
          <div className="space-y-5 text-left text-lg leading-relaxed text-body-700 dark:text-body-300">
            <p>
              Fan Control started in 2019 with a problem on my own PC: I wanted
              my case fans to respond to my GPU temperature, but my
              motherboard&apos;s fan controls only listened to the CPU.
              SpeedFan was no longer keeping up with newer hardware, so I built
              the tool I was looking for, using LibreHardwareMonitor as a
              foundation.
            </p>
            <p>
              Once it was good enough for me, I figured it might be good enough
              for others too. I shared it in{" "}
              <TrackedExternalLink href="https://linustechtips.com/topic/1099996-fancontrol-my-take-on-a-speedfan-replacement/">
                a Linus Tech Tips forum thread
              </TrackedExternalLink>
              , where feedback from fellow PC enthusiasts helped shape its
              development. What began as a personal project grew into Fan
              Control.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-3xl text-left">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
            Built together
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-body-900 dark:text-white sm:text-4xl">
            Better support, shared with everyone.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-body-700 dark:text-body-300">
            Hardware shouldn&apos;t have to depend on one app or one company.
            When developers, manufacturers and enthusiasts share their work,
            more people can build on it—and more hardware can stay useful for everyone.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Border as="article" className="md:col-span-2">
            <h3 className="text-xl font-semibold text-body-900 dark:text-white">
              LibreHardwareMonitor
            </h3>
            <p className="mt-3 leading-relaxed text-body-700 dark:text-body-300">
              Fan Control builds on LibreHardwareMonitor, an open-source
              project with a wealth of hardware support built by the community.
              Anyone can contribute, and those improvements are shared with
              other projects too.
            </p>
            <TrackedExternalLink
              href={consts.urls.lhmGithubPageUrl}
              className="mt-5 inline-block font-semibold text-primary-600 dark:text-primary-200"
            >
              Explore LibreHardwareMonitor
            </TrackedExternalLink>
          </Border>
          <section className="mt-4 md:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-body-600 dark:text-body-400">
              Featured examples
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "ARCTIC fan controller",
                  description:
                    "Working with ARCTIC, I contributed support for its 10-channel controller to LibreHardwareMonitor, so other projects can use it too.",
                  href: "https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/pull/2152",
                  linkText: "Read the contribution"
                },
                {
                  title: "OpenFAN",
                  description:
                    "Sasa Karanovic shared his open-hardware fan controller project with me. We confirmed it would work well with Fan Control through a plugin.",
                  href: "https://github.com/SasaKaranovic/OpenFanController",
                  linkText: "Explore OpenFAN"
                },
                {
                  title: "Community plugins",
                  description:
                    "Fan Control's plugin system lets any developer add sensors and controls for more hardware and software. Download a plugin, then install it from Fan Control to expand its capabilities.",
                  href: consts.urls.pluginListUrl,
                  linkText: "Browse community plugins"
                },
                {
                  title: "Community translations",
                  description:
                    "Most of Fan Control's translations were contributed by the community, making it easier for more people to use.",
                  href: "https://github.com/Rem0o/FanControl.i18n",
                  linkText: "Explore translations"
                }
              ].map((example) => (
                <Border as="article" key={example.title}>
                  <h4 className="text-xl font-semibold text-body-900 dark:text-white">
                    {example.title}
                  </h4>
                  <p className="mt-3 leading-relaxed text-body-700 dark:text-body-300">
                    {example.description}
                  </p>
                  <TrackedExternalLink
                    href={example.href}
                    className="mt-5 inline-block font-semibold text-primary-600 dark:text-primary-200"
                  >
                    {example.linkText}
                  </TrackedExternalLink>
                </Border>
              ))}
            </div>
          </section>
        </div>
        <p className="mt-6 text-left text-sm text-body-600 dark:text-body-400">
          Fan Control itself is closed source; its hardware support builds on
          open-source projects and community contributions.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-8 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <Border className="p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
              Independently developed
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-body-900 dark:text-white">
              Enjoying Fan Control?
            </h2>
            <p className="mt-4 leading-relaxed text-body-700 dark:text-body-300">
              Fan Control is free to use. If it has made your PC a little
              quieter or easier to live with, a donation helps me keep
              improving and maintaining it. Thank you for your support.
            </p>
            <button
              type="button"
              onClick={() => {
                setDownloadUrl(null);
                setShowDonationModal(true);
              }}
              className="mt-6 cursor-pointer rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white hover:bg-primary-700"
            >
              Support Fan Control
            </button>
            <p className="mt-3 text-sm text-body-600 dark:text-body-400">
              Donations are entirely optional.
            </p>
          </Border>
          <Border className="flex flex-col justify-center p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
              From the community
            </p>
            <blockquote className="mt-5 text-lg font-medium leading-relaxed text-body-800 dark:text-body-100">
              &ldquo;No third-party software, at all, as much as they might want
              to tout that they do, {"[has]"} this level of control. This is
              what happens when someone that sees a problem, is an enthusiast,
              and is a programmer, gets involved and says I&apos;m gonna do
              something that nobody has been doing a way I feel they should do
              it, and they did it right in my opinion.&rdquo;
            </blockquote>
            <TrackedExternalLink
              href={consts.urls.videoUrl}
              className="mt-5 w-fit font-semibold text-primary-600 dark:text-primary-200"
            >
              — JayzTwoCents
            </TrackedExternalLink>
          </Border>
        </div>
      </section>

      <section className="border-t border-body-200 px-6 pb-20 pt-16 text-center dark:border-body-800 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">
          In the press
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-body-900 dark:text-white">
          Featured articles
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {articles.map((article) => {
            const { name, imageAssetPath, href, imageClassNames } = article;
            return ArticleReference(name, imageAssetPath, href, imageClassNames);
          })}
        </div>
      </section>

      {showDonationModal && (
        <DonationModal
          exitModal={() => setShowDonationModal(false)}
          onDownload={
            downloadUrl
              ? () => {
                  if (window.gtag) {
                    window.gtag("event", "file_download", {
                      file_name: downloadUrl.split("/").pop(),
                      link_url: downloadUrl,
                      transport_type: "beacon"
                    });
                  }
                  window.location.assign(downloadUrl);
                }
              : undefined
          }
        />
      )}
      {showDownloadModal &&
        DownloadModal({
          version: versionInfo.Number,
          exitModal: () => setShowDownloadModal(false),
          onDownload: (url) => {
            setShowDownloadModal(false);
            setDownloadUrl(url);
            setShowDonationModal(true);
          }
        })}
    </div>
  );
};
