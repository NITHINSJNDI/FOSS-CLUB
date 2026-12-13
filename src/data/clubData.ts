export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SectionCoord {
  code: string;
  label: string;
  id: string;
}

export interface OssTool {
  id: string;
  name: string;
  role: string;
  summary: string;
  clubUsage: string;
  highlight: string;
  workshopCadence: string;
}

export interface MomentItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  date: string;
  aspect: 'wide' | 'portrait';
  description: string;
  imageUrl?: string;
}

export interface TeamMember {
  id: string;
  role: string;
  name: string;
  avatarUrl?: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ContactInfo {
  email: string;
  linkedinLabel: string;
  linkedinUrl: string;
  primaryContactName: string;
  primaryContactRole: string;
  phone: string;
  campusAddress: string;
}

export const CLUB_META = {
  name: 'FOSS Club CIT',
  institution: 'Chennai Institute of Technology',
  description:
    'A student-led open-source community at Chennai Institute of Technology building, learning, and collaborating together.',
  joinUrl: 'https://fossunited.org/clubs',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Tools', href: '#stack' },
  { label: 'Moments', href: '#moments' },
  { label: 'Team', href: '#crew' },
];

export const SECTION_COORDS: SectionCoord[] = [
  { code: '01', label: 'Home', id: 'hero' },
  { code: '02', label: 'About', id: 'about' },
  { code: '03', label: 'Tools', id: 'stack' },
  { code: '04', label: 'Moments', id: 'moments' },
  { code: '05', label: 'Team', id: 'crew' },
  { code: '06', label: 'Join', id: 'join' },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    title: 'Linux & Tooling Clinics',
    description:
      'Hands-on campus sessions covering Linux installation, everyday workflows, and open-source developer tools in the CIT lab block.',
    highlight: 'Beginner-friendly campus workshops',
  },
  {
    number: '02',
    title: 'FOSS Hack & DevSprints',
    description:
      'Collaborative weekend builds, Hacktoberfest sprints, and guided sessions where students ship real projects together.',
    highlight: 'Weekend build sprints & hackathons',
  },
  {
    number: '03',
    title: 'Zero-Gatekeeping Mentorship',
    description:
      'First-year builders across all branches pair directly with experienced student mentors—no prior experience needed.',
    highlight: 'Real-world open-source collaboration',
  },
];

export const OSS_TOOLS: OssTool[] = [
  {
    id: 'linux',
    name: 'Linux',
    role: 'Operating System',
    summary:
      'The open-source operating system powering modern servers, cloud infrastructure, and developer workstations worldwide.',
    clubUsage:
      'Monthly campus install fests and beginner-friendly Linux clinics in the CIT lab block.',
    highlight: 'Beginner-friendly campus workshops',
    workshopCadence: 'Monthly Lab Session',
  },
  {
    id: 'git',
    name: 'Git',
    role: 'Version Control',
    summary:
      'Collaborative history tracking that lets student teams work on shared projects safely without losing progress.',
    clubUsage:
      'Guided first-contribution workshops and Hacktoberfest sessions so every new member ships with confidence.',
    highlight: 'Real-world open-source collaboration',
    workshopCadence: 'Bi-weekly Clinic',
  },
  {
    id: 'docker',
    name: 'Docker',
    role: 'Containers',
    summary:
      'Portable, reproducible project environments so every teammate runs the exact same setup in seconds.',
    clubUsage:
      'Weekend build templates and shared hackathon starter stacks during FOSS Hack.',
    highlight: 'Weekend build sprints & hackathons',
    workshopCadence: 'Sprint Prep',
  },
];

export const MOMENTS_LIST: MomentItem[] = [
  {
    id: 'm-1',
    index: '01',
    title: 'FOSS Hack Campus Sprint',
    tag: 'Hackathon',
    date: 'Feb 2026',
    aspect: 'wide',
    description:
      'A 36-hour open-source build sprint at CIT Chennai where student teams created campus utilities and community web apps.',
    imageUrl: '',
  },
  {
    id: 'm-2',
    index: '02',
    title: 'Linux Install Fest',
    tag: 'Workshop',
    date: 'Jan 2026',
    aspect: 'portrait',
    description:
      'Hands-on setup clinic helping first-year students install Linux and explore open-source tools.',
    imageUrl: '',
  },
  {
    id: 'm-3',
    index: '03',
    title: 'First Contribution Bootcamp',
    tag: 'Workshop',
    date: 'Dec 2025',
    aspect: 'wide',
    description:
      'Interactive session guiding students from their first project fork to an approved community contribution.',
    imageUrl: '',
  },
  {
    id: 'm-4',
    index: '04',
    title: 'Weekend Build Sprint',
    tag: 'Community',
    date: 'Nov 2025',
    aspect: 'portrait',
    description:
      'Collaborative evening session fixing bugs and improving documentation across student-maintained projects.',
    imageUrl: '',
  },
  {
    id: 'm-5',
    index: '05',
    title: 'Maintainer Fireside',
    tag: 'Talk',
    date: 'Oct 2025',
    aspect: 'wide',
    description:
      'Open-source maintainers sharing stories on building public software, documentation, and welcoming communities.',
    imageUrl: '',
  },
  {
    id: 'm-6',
    index: '06',
    title: 'Hacktoberfest Night',
    tag: 'Open Source',
    date: 'Oct 2025',
    aspect: 'portrait',
    description:
      'Late-evening collaborative sprint with live reviews and peer mentoring.',
    imageUrl: '',
  },
  {
    id: 'm-7',
    index: '07',
    title: 'Systems Study Circle',
    tag: 'Study Jam',
    date: 'Sep 2025',
    aspect: 'wide',
    description:
      'Peer-led study circle exploring systems programming and open-source architecture.',
    imageUrl: '',
  },
  {
    id: 'm-8',
    index: '08',
    title: 'Workspace & Tooling Swap',
    tag: 'Showcase',
    date: 'Aug 2025',
    aspect: 'portrait',
    description:
      'Students demoing their favorite open-source productivity setups and workflows.',
    imageUrl: '',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lead',
    role: 'Lead',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 'co-lead',
    role: 'Co-Lead',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 'tech-lead',
    role: 'Technical Lead',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 'design-lead',
    role: 'Design Lead',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 'community-lead',
    role: 'Community & Events Lead',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 'faculty-coordinator',
    role: 'Faculty Coordinator',
    name: 'ABC',
    avatarUrl: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
];

export const contactInfo: ContactInfo = {
  email: 'fossclub@citchennai.net',
  linkedinLabel: 'linkedin.com/company/foss-club-cit',
  linkedinUrl: 'https://www.linkedin.com',
  primaryContactName: 'ABC',
  primaryContactRole: 'Chapter Lead',
  phone: '+91 00000 00000',
  campusAddress: 'Chennai Institute of Technology, Kundrathur, Chennai',
};

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'GitHub', href: 'https://github.com', external: true },
  { label: 'Telegram', href: 'https://t.me', external: true },
  { label: 'Instagram', href: 'https://instagram.com', external: true },
  { label: 'FOSS United', href: 'https://fossunited.org', external: true },
  {
    label: 'Code of Conduct',
    href: 'https://fossunited.org/code-of-conduct',
    external: true,
  },
];
