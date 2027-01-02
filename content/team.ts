// ---------------------------------------------------------------------------
// TEAM — mission, the people, and the mentors.
//
// NOBODY IS LABELLED A FOUNDER. Team instruction 2026-08-23: the four people
// who started Horizon are listed as members, exactly like everyone who joins
// after them. A "founders" heading builds a tier no new member can ever reach,
// which is the opposite of what this team is for. The founding itself is still
// told, in the mission paragraph, as leaders from three existing teams — the
// story without the rank.
//
// Every fact here comes from the team. Nothing is invented. Where the team has
// not supplied something yet (a member's years in FIRST, a portrait) the field
// is left empty, and the page shows a designed placeholder rather than a
// plausible-sounding guess.
// ---------------------------------------------------------------------------

/** The mission paragraph, supplied verbatim by the team. Do not reword. */
export const mission =
  'We are Horizon (FTC 36596), a dedicated group of high school students based in Oregon that seeks to become the best in the robotics program named the FIRST Tech Challenge (FTC). Originally founded in 2026 by leaders from three existing teams, our community, nonprofit team seeks to combine experience from some of the most dedicated students in the world to learn new skills, spread knowledge, and create excellence in everything we do.';

export type Member = {
  name: string;
  /** What they work on. Team-confirmed 2026-08-16. */
  role: string;
  /** The FTC team they came from, if there is one. */
  formerTeam?: string;
  /** Experience, stated as a year count — e.g. 'Sixth year in FIRST'. */
  experience?: string;
  /**
   * Square portrait under /public/team/, rendered as a small circle. 320 x 320
   * is plenty. Leave it off and the card shows the member's initial.
   */
  photo?: string;
};

export const members: Member[] = [
  {
    name: 'Levin',
    role: 'Design / Build / Programming',
    formerTeam: 'FTC 12808',
    experience: 'Third year in FIRST',
    photo: '/team/levin.webp',
  },
  {
    name: 'Saket',
    role: 'Design / Programming / Business',
    formerTeam: 'FTC 23511',
    experience: 'Sixth year in FIRST',
    photo: '/team/saket.webp',
  },
  {
    name: 'Nippurn',
    role: 'Design / Build / Business',
    formerTeam: 'FTC 32154',
    experience: 'Fifth year in FIRST',
    photo: '/team/nippurn.webp',
  },
  {
    name: 'Nico',
    role: 'Design / Build',
    experience: 'Fifth year in FIRST',
    // <!-- PLACEHOLDER: Nico's prior FTC team, if he came from one. -->
    photo: '/team/nico.webp',
  },
  // The four below joined over the 2026 offseason and gave their own details in
  // #student website update pt. 2 on Discord, 2026-09-03 onward. Standardized
  // 2026-09-20 to the same format as the four above: first name only, and
  // formerTeam as a bare team number.
  //
  // Their photos are the files each of them posted, cropped to the same
  // 320 x 320 WebP treatment as the four above.
  {
    name: 'Alejandro',
    role: 'Hardware',
    formerTeam: 'FTC 750',
    experience: 'Eighth year in FIRST',
    photo: '/team/alejandro.webp',
  },
  {
    name: 'Ian',
    role: 'Programming / Business',
    experience: 'First year in FIRST',
    // No formerTeam: he confirmed "No previous team" (2026-09-03).
    photo: '/team/ian.webp',
  },
  {
    name: 'Dohun',
    role: 'Programming / Business / CAD',
    formerTeam: 'FTC 22489',
    experience: 'Fifth year in FIRST',
    photo: '/team/dohun.webp',
  },
  {
    name: 'Preetham',
    role: 'Programming',
    experience: 'First year in FIRST',
    // No formerTeam: he confirmed "No experience beforehand" (2026-09-06).
    // No photo: team instruction 2026-09-19 was to leave his card on the
    // designed initial-letter placeholder rather than wait on a photo.
  },
  {
    name: 'Jairo',
    role: 'Build / Business',
    formerTeam: 'FTC 750',
    experience: 'Third year in FIRST',
    // No photo yet: the team is getting a new one (2026-11-05). Add
    // photo: '/team/jairo.webp' once it arrives.
  },
  {
    name: 'Alvin',
    role: 'Lead Drive / Builder',
    experience: 'Second year in FIRST',
    // <!-- PLACEHOLDER: Alvin's prior FTC team, if there is one. -->
    photo: '/team/alvin.webp',
  },
];

/**
 * Shown on the Team page. This is a real, current position: the team is
 * actively recruiting through the summer and offseason.
 */
export const recruiting = {
  heading: 'Join the team',
  body: 'We are looking for high school students in the Portland area who are dedicated and willing to learn. Prior experience helps, but it is not required.',
};

// ---------------------------------------------------------------------------
// MENTORS
//
// Adults and alumni who work with the team. Supplied by the team one at a time,
// 2026-08-17 onward.
//
// Photos go in /public/team/mentors/ as square crops, 320 x 320 is plenty — the
// site renders them as small circles on purpose, because the photos available
// are low resolution and a circle at 80px hides what a full-bleed portrait
// would advertise. Leave `photo` off and the card shows the person's initial
// rather than a hole.
// ---------------------------------------------------------------------------
export type Mentor = {
  name: string;
  /** Where they work or study now, as the team stated it. */
  title: string;
  /** Employer or school link, if there is one. */
  href?: string;
  /** Their own FIRST history. */
  background?: string;
  /**
   * One verified honour, if they have one. Rendered as a plain second line in
   * the same weight as `background` — team instruction 2026-08-17: every mentor
   * is listed as an equal, and giving one of them a highlighted badge reads as
   * a star among staff rather than as a fact about them.
   */
  honour?: string;
  /** A short line on what they mentor the team on. */
  mentorsOn: string;
  /** Square photo under /public/team/mentors/. */
  photo?: string;
};

export const mentors: Mentor[] = [
  {
    name: 'Declan Simcich',
    title: 'Employee at Offset Robotics',
    href: 'https://offsetrobotics.com',
    background: 'FTC 26000 alumni',
    mentorsOn: 'Game strategy, robot hardware, and design philosophy',
    photo: '/team/mentors/declan.webp',
  },
  {
    name: 'Bilal Chaudhary',
    title: 'Employee at Offset Robotics',
    href: 'https://offsetrobotics.com',
    background: 'FTC 26000 alumni',
    mentorsOn: 'Robot hardware',
    photo: '/team/mentors/bilal.webp',
  },
  {
    name: 'Joshua Wang',
    title: 'Student at MIT',
    background: 'FTC 16460 alumni',
    mentorsOn: 'Robot hardware',
    photo: '/team/mentors/joshua.webp',
  },
  {
    name: 'Nishant Vikramaditya',
    title: 'Founder of Tektite',
    href: 'https://tektitebiz.com/',
    background: 'FTC 21229 alumni',
    honour: 'FIRST Tech Challenge World Champion',
    mentorsOn: 'Programming (simulation and replay, command base, etc.)',
    photo: '/team/mentors/nishant.webp',
  },
  {
    name: 'Devyn',
    title: 'Student on FTC 14343',
    background: 'FTC 23396 alumni',
    mentorsOn: 'Game strategy, programming (simulation, command base, etc.)',
    photo: '/team/mentors/devyn.webp',
  },
  {
    name: 'Patrick Chu',
    title: 'Student at MIT',
    background: 'FTC 9614 and FTC 28596 alumni',
    mentorsOn: 'Robot hardware and design philosophy',
    photo: '/team/mentors/patrick.webp',
  },
];

/**
 * Facts about the FIRST Tech Challenge itself, for readers who have never heard
 * of it. Figures are FIRST's own published numbers for the 2024–25 season, as
 * cited in the team's sponsorship package.
 */
export const aboutFtc = {
  season: '2024–25 season',
  stats: [
    { figure: '100,000+', label: 'students competing worldwide' },
    { figure: '8,000+', label: 'teams across the program' },
  ],
  body: 'The FIRST Tech Challenge is a robotics competition for middle and high school students, run by FIRST, the largest nonprofit robotics organization in the world. Every season a new game is announced, and every team gets the same few months to design, build, program, and campaign a robot for it. Students come out the other side with mechanical, software, and nontechnical skills that the program is quite deliberately trying to send into the next generation of engineers.',
  href: 'https://www.firstinspires.org/robotics/ftc',
  /**
   * Event photography supplied by the team. These are FIRST Championship
   * scenes, not Horizon's own competitions — the captions say so.
   */
  photos: [
    {
      src: '/ftc/pit-hall.webp',
      alt: 'The pit and exhibition hall at the FIRST Championship, crowded with teams and sponsor booths',
      width: 1600,
      height: 1067,
    },
    {
      src: '/ftc/field.webp',
      alt: 'A FIRST Tech Challenge match in progress at the FIRST Championship, drivers at the field with the score on the screen',
      width: 1200,
      height: 800,
    },
  ],
  photoCaption: 'Photos from the FIRST Championship.',
};
