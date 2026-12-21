// A release's files on GitHub and their addresses, built from its version alone: each is
// `apertrust-<version>-<os>-<arch>[-<kind>].<ext>`, the version as the release names it, so
// 0.1.0a's are apertrust-0.1.0a-macos-arm64.dmg, apertrust-0.1.0a-linux-amd64.deb and so on.

const repo = "https://github.com/apertrust/apertrust";

export type DownloadFile = { label: string; name: string; url: string };
export type Platform = { os: string; name: string; files: DownloadFile[] };

export type Downloads = {
  /** The release's page on GitHub. */
  page: string;
  /** The checksums published beside the files. */
  sums: string;
  macos: { arm: DownloadFile; intel: DownloadFile };
  windows: { setup: DownloadFile };
  linux: { appimage: DownloadFile };
  /** Every file, by system, in the order the download page lists them. */
  platforms: Platform[];
};

/** The files of `version` (0.1.0, 0.1.0a, 0.1.0b). A version that doesn't fit the pattern stops
 * the site's build, so a wrong one never becomes a broken link. */
export function downloads(version: string): Downloads {
  if (!/^\d+\.\d+\.\d+[ab]?$/.test(version)) {
    throw new Error(`release ${version}: not X.Y.Z, X.Y.Za or X.Y.Zb`);
  }
  const tag = `${repo}/releases/download/release-${version}`;
  const file = (label: string, rest: string): DownloadFile => {
    const name = `apertrust-${version}-${rest}`;
    return { label, name, url: `${tag}/${name}` };
  };

  const macos = {
    arm: file(".dmg, Apple silicon", "macos-arm64.dmg"),
    intel: file(".dmg, Intel", "macos-x86_64.dmg"),
  };
  const windows = {
    setup: file("installer .exe", "windows-x64-setup.exe"),
    portable: file("portable .zip", "windows-x64-portable.zip"),
    armSetup: file("on Arm, installer", "windows-arm64-setup.exe"),
    armPortable: file("on Arm, portable", "windows-arm64-portable.zip"),
  };
  const lin = {
    appimage: file(".AppImage", "linux-x86_64.AppImage"),
    deb: file(".deb", "linux-amd64.deb"),
    rpm: file(".rpm", "linux-x86_64.rpm"),
    tar: file(".tar.gz", "linux-x86_64.tar.gz"),
    armAppimage: file("Arm .AppImage", "linux-aarch64.AppImage"),
    armDeb: file("Arm .deb", "linux-arm64.deb"),
    armRpm: file("Arm .rpm", "linux-aarch64.rpm"),
    armTar: file("Arm .tar.gz", "linux-aarch64.tar.gz"),
  };

  return {
    page: `${repo}/releases/tag/release-${version}`,
    sums: `${tag}/SHA256SUMS`,
    macos,
    windows,
    linux: lin,
    platforms: [
      { os: "macos", name: "macOS", files: Object.values(macos) },
      { os: "windows", name: "Windows", files: Object.values(windows) },
      { os: "linux", name: "Linux", files: Object.values(lin) },
    ],
  };
}

/** The release's checksums, read from its SHA256SUMS when the site is built: a plain download
 * of the file, once a build, never GitHub's API. Before the release is published, or offline,
 * there is none, and the notes list the files without them. */
export async function checksums(d: Downloads): Promise<{ name: string; sha256: string }[]> {
  let text: string;
  try {
    const response = await fetch(d.sums, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) return [];
    text = await response.text();
  } catch {
    return [];
  }
  const sums = new Map<string, string>();
  for (const line of text.split("\n")) {
    const m = line.match(/^([0-9a-f]{64})\s+\*?(\S+)\s*$/);
    if (m) sums.set(m[2], m[1]);
  }
  return d.platforms
    .flatMap((p) => p.files)
    .filter((f) => sums.has(f.name))
    .map((f) => ({ name: f.name, sha256: sums.get(f.name)! }));
}
