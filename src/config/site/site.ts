import snapshot from './releases.json';
import type { WebsiteRelease } from '../../types';

export const ANDROID_REPO = 'Shimizu019/cova-vault';
export const WEBSITE_REPO = 'Shimizu019/cova-vault-website';
export const ANDROID_REPO_URL = `https://github.com/${ANDROID_REPO}`;
export const WEBSITE_REPO_URL = `https://github.com/${WEBSITE_REPO}`;
export const ANDROID_RELEASES_URL = `${ANDROID_REPO_URL}/releases`;

export const releases: WebsiteRelease[] = snapshot;

export type ReleaseChannel = 'stable' | 'beta' | 'prerelease';

export const releaseChannel = (release: WebsiteRelease): ReleaseChannel => {
  if (release.stable) return 'stable';
  if (/beta/i.test(release.tag)) return 'beta';
  return 'prerelease';
};

export const releaseChannelLabel = (release: WebsiteRelease): string => {
  switch (releaseChannel(release)) {
    case 'stable':
      return 'Stable';
    case 'prerelease':
      return 'Prerelease';
    default:
      return 'Beta';
  }
};

export const latestRelease = releases[0];

// Release history stays newest first. Only the installer prioritizes stable builds.
export function getDownloadOptions(history: WebsiteRelease[]) {
  const builds = history.filter((item) => item.apkUrl);
  return (['stable', 'beta', 'prerelease'] as const).flatMap((channel) => {
    const build = builds.find((item) => releaseChannel(item) === channel);
    return build ? [build] : [];
  });
}

export const downloadOptions = getDownloadOptions(releases);
export const recommendedRelease = downloadOptions[0];

const siteConfig = {
  productName: 'Cova Vault',
  websiteName: 'Cova Vault — Official Website',
  tagline:
    'A privacy-focused personal vault for credentials, notes, tasks, finance tracking, savings goals, and more — running locally on your Android device with no cloud sync required.',
  /** Verified Android application facts (from the Android project) */
  appId: 'com.cova.vault',
  minSdkVersion: 24,
  androidRepo: ANDROID_REPO,
  websiteRepo: WEBSITE_REPO,
  androidRepoUrl: ANDROID_REPO_URL,
  websiteRepoUrl: WEBSITE_REPO_URL,
  androidReleasesUrl: ANDROID_RELEASES_URL,
};

export default siteConfig;
