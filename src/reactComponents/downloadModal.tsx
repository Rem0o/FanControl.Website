import { icons } from "../common/icons";
import { Icon } from "./icon";
import { TrackedExternalLink } from "./links";
import { Modal } from "./modal";
import { latestRelease, type Asset } from "./services/versionService";

type DownloadProps = {
  version: number;
  exitModal: () => void;
  onDownload: (url: string) => void;
};

type AssetType = "portable" | "installer" | "unknown";

type DownloadableAsset = {
  name: string;
  runtime: string;
  runtimeDetail?: string;
  url: string;
  type: AssetType;
};

function ExtensionToAssetType(ext: string): AssetType {
  switch (ext) {
    case "zip":
      return "portable";
    case "exe":
      return "installer";
    default:
      return "unknown";
  }
}

function GetDownloadable(
  asset: Asset
): DownloadableAsset {
  const splitted = asset.name.split(".");
  const [name, extension] = splitted;

  const expectedExtensions = ["zip", "exe"];
  if (!expectedExtensions.includes(extension)) {
    return { name, runtime: name, url: asset.browser_download_url, type: "unknown" };
  }

  var splittedName = name.split("_");
  // fc_version_net_major_minor
  const [, version, , major, minor] = splittedName;

  const dotnetString = major == "4" ? ".NET Framework" : ".NET";
  const dotnetVersionString =
    minor == "0" ? major.toString() : `${major}.${minor}`;

  return {
    name: `Fan Control V${version} ${dotnetString} ${dotnetVersionString}`,
    runtime: `${dotnetString} ${dotnetVersionString}`,
    runtimeDetail: major == "4"
      ? "Legacy - included with Windows"
      : "Modern - separate runtime required",
    url: asset.browser_download_url,
    type: ExtensionToAssetType(extension)
  };
}

function Download(props: DownloadProps) {
  const downloadableAssets = latestRelease.assets
    .map((a) => GetDownloadable(a))
    .filter((x) => !x.name.includes("NET 7"));
  const grouped = Object.groupBy(downloadableAssets, (a) => a.type);

  return (
    <div className="max-h-[calc(100dvh-5rem)] w-full overflow-y-auto text-left">
      <p className="pr-10 text-sm font-semibold text-primary-600 dark:text-primary-300">
        Fan Control {latestRelease.tag_name}
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-body-900 dark:text-white">
        Choose a download
      </h2>
      <p className="mt-2 text-sm text-body-600 dark:text-body-400">
        All versions have the same features and work the same once running.
      </p>
      <div className="mt-6 space-y-5">
        {grouped.installer && DownloadableAssetAssetGroup(grouped.installer, "Installer", props)}
        {grouped.portable && DownloadableAssetAssetGroup(grouped.portable, "Portable (.zip)", props)}
      </div>
    </div>
  );
}

function DownloadableAssetAssetGroup(
  assets: DownloadableAsset[],
  name: string,
  props: DownloadProps
) {
  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold text-body-700 dark:text-body-200">{name}</h3>
      <div className="space-y-2">
        {assets.map((asset) => DownloadableAssetLink(asset, name, props))}
      </div>
    </section>
  );
}

function DownloadableAssetLink(asset: DownloadableAsset, group: string, props: DownloadProps) {
  return (
    <TrackedExternalLink
      key={asset.url}
      href={asset.url}
      aria-label={`${asset.name}, ${group}${asset.runtimeDetail ? `. ${asset.runtimeDetail}` : ""}`}
      className="flex items-center justify-between gap-4 rounded-lg border border-body-200 bg-white/70 px-4 py-2.5 font-medium text-body-900 no-underline hover:border-primary-400 hover:bg-primary-50/20 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 dark:border-body-600 dark:bg-body-900/50 dark:text-body-100 dark:hover:border-primary-400 dark:hover:bg-body-700 dark:hover:text-white"
      onClick={(event) => {
        event.preventDefault();
        props.onDownload(asset.url);
      }}
    >
      <span className="min-w-0">
        <span className="block">{asset.runtime}</span>
        {asset.runtimeDetail && (
          <span className="block text-xs font-normal text-body-600 dark:text-body-400">
            {asset.runtimeDetail}
          </span>
        )}
      </span>
      <Icon icon={icons.download} className="h-5 w-5 shrink-0 text-body-500 dark:text-body-400" />
    </TrackedExternalLink>
  );
}

export const DownloadModal = (props: DownloadProps) => (
  <Modal exitModal={props.exitModal}>{Download(props)}</Modal>
);
