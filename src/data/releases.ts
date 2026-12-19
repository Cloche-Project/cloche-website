// The current release of each Cloche line. Keep in step with PRETTY_NAME in the image recipes
// (cloche, cloche-standard, cloche-xe: "Cloche 45 (Ascent)", "Cloche Xe 45 (Steamroller)";
// cloche-pro, cloche-pro-workstation: "Cloche PRO 10 (Lunar Slate)").
// Codenames and upstream names are not translated.
// isNew puts an "Out now" chip on the line's carousel slide: set it on release day, clear it a few weeks later.
export const RELEASES = {
	cloche: { name: 'Cloche', version: '45', codename: 'Ascent', base: 'Fedora 45', tech: 'rpm-ostree', isNew: true },
	pro: { name: 'Cloche PRO', version: '10', codename: 'Lunar Slate', base: 'CentOS Stream 10', tech: 'bootc', isNew: false },
	xe: { name: 'Cloche Xe', version: '45', codename: 'Steamroller', base: 'Bazzite 45', tech: 'rpm-ostree', isNew: true },
} as const;

export type ReleaseId = keyof typeof RELEASES;
export const RELEASE_IDS = Object.keys(RELEASES) as ReleaseId[];
