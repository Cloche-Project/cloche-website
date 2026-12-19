// The current release of each Cloche line. Keep in step with PRETTY_NAME in the image recipes
// (cloche, cloche-standard, cloche-xe: "Cloche 45 (Ascent)", "Cloche Xe 45 (Steamroller)";
// cloche-pro, cloche-pro-workstation: "Cloche PRO 10 (Lunar Slate)").
// Codenames and upstream names are not translated.
export const RELEASES = {
	cloche: { name: 'Cloche', version: '45', codename: 'Ascent', base: 'Fedora 45', tech: 'rpm-ostree' },
	pro: { name: 'Cloche PRO', version: '10', codename: 'Lunar Slate', base: 'CentOS Stream 10', tech: 'bootc' },
	xe: { name: 'Cloche Xe', version: '45', codename: 'Steamroller', base: 'Bazzite 45', tech: 'rpm-ostree' },
} as const;

export type ReleaseId = keyof typeof RELEASES;
export const RELEASE_IDS = Object.keys(RELEASES) as ReleaseId[];
