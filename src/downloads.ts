// A release's files on GitHub and their addresses, built from its version and its build
// number, the count of commits in its packages' names (`build:` in its notes' front matter).
//
// The names follow the app's docs/packaging.md, The file names: `apertrust-<version>-<os>-
// <arch>[-<kind>].<ext>`, the version `X.Y.Z+N` on macOS and Windows and, for an alpha or a
// beta, `X.Y.Z~a+N` or `X.Y.Z~b+N` on Linux. The release workflow publishes `+` and `~` as `.`,
// since GitHub renames an asset with other characters, so 0.1.0a's build 615 is
// apertrust-0.1.0.615-macos-arm64.dmg and apertrust-0.1.0.a.615-linux-amd64.deb.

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

/** The files of `version` (0.1.0, 0.1.0a, 0.1.0b) at build `build`. A version or build that
 * doesn't fit the pattern stops the site's build, so a wrong one never becomes a broken link. */
export function downloads(version: string, build: number): Downloads {
  const m = version.match(/^(\d+\.\d+\.\d+)([ab]?)$/);
  if (!m) throw new Error(`release ${version}: not X.Y.Z, X.Y.Za or X.Y.Zb`);
  if (!Number.isInteger(build) || build < 1) {
    throw new Error(`release ${version}: build ${build} is not a count of commits`);
  }
  const [, numbers, stage] = m;
  const plain = `${numbers}.${build}`;
  const linux = stage ? `${numbers}.${stage}.${build}` : plain;
  const tag = `${repo}/releases/download/release-${version}`;
  const file = (label: string, v: string, rest: string): DownloadFile => {
    const name = `apertrust-${v}-${rest}`;
    return { label, name, url: `${tag}/${name}` };
  };

  const macos = {
    arm: file(".dmg, Apple silicon", plain, "macos-arm64.dmg"),
    intel: file(".dmg, Intel", plain, "macos-x86_64.dmg"),
  };
  const windows = {
    setup: file("installer .exe", plain, "windows-x64-setup.exe"),
    portable: file("portable .zip", plain, "windows-x64-portable.zip"),
    armSetup: file("on Arm, installer", plain, "windows-arm64-setup.exe"),
    armPortable: file("on Arm, portable", plain, "windows-arm64-portable.zip"),
  };
  const lin = {
    appimage: file(".AppImage", linux, "linux-x86_64.AppImage"),
    deb: file(".deb", linux, "linux-amd64.deb"),
    rpm: file(".rpm", linux, "linux-x86_64.rpm"),
    tar: file(".tar.gz", linux, "linux-x86_64.tar.gz"),
    armAppimage: file("Arm .AppImage", linux, "linux-aarch64.AppImage"),
    armDeb: file("Arm .deb", linux, "linux-arm64.deb"),
    armRpm: file("Arm .rpm", linux, "linux-aarch64.rpm"),
    armTar: file("Arm .tar.gz", linux, "linux-aarch64.tar.gz"),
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
