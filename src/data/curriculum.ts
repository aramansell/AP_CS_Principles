/**
 * Master curriculum data for the IBW AP CS Principles course, 2026-27.
 *
 * ONE source of truth. Everything data-driven on the site derives from this
 * file at build time:
 *   - the unified Dashboard & Pacing Calendar (src/pages/index.astro & src/pages/pace.astro)
 *   - PACING.md (src/integrations/pacing-md.ts)
 *   - the CED coverage matrix (src/pages/docs/coverage.astro)
 *   - the prev/next chain on every lesson page (src/layouts/LessonLayout.astro)
 *
 * Course shape (Unity all year, on B days):
 *   Phase 1  Units 1-5  The Overworld       — fork the starter, movement, stats,
 *                                             turret, enemy AI, axe & cave door
 *   Phase 2  Units 6-8  The Cave & 3D       — jump, double jump, tilemaps, ladders,
 *                       Marble Madness        plus 3D Roll-a-Ball & Marble Madness
 *   Phase 3  Unit 9     Data & Systems      — interactive labs: binary, compression,
 *                                             datasets, systems, the Internet,
 *                                             encryption, impact & licenses
 *   Phase 4  Unit 10    3D Lists & Loops    — 3D Simon Says & 3D Snake (List<T>,
 *                                             for loops, parameterized procedures)
 *   Phase 5  Unit 11    Create PT+Exam      — Create performance task (30%),
 *                                             MC + written-response sprint
 *   Phase 6  Unit 12    3D Tower Defense    — post-exam 3D Tower Defense capstone
 *
 * AP CSP exam: Friday May 14, 2027, 8:00 AM (Session 1).
 * Create PT due: Friday April 30, 2027, 11:59 PM ET (AP Digital Portfolio).
 */

export const EXAM_DATE = '2027-05-14';
export const EXAM_TIME = '8:00 AM (Session 1)';
export const CPT_DEADLINE = '2027-04-30';

/** B-day calendar for IBW 2026-27, taken from the IBW Trivory calendar
 *  (trivory.com/ibw/calendar, read Sept 2026). The district alternates A/B
 *  on every school day; "Flex B" days are B days on a modified schedule
 *  and count as normal class days for this course. The January finals day
 *  Jan 21 is the B-side of finals week - the semester 1 final runs on it,
 *  on the normal bell schedule. June finals days (Jun 4-8) carry no A/B
 *  label and are not class days: the last B day of the year is Jun 3, and
 *  the semester 2 final meets on this course's period during June finals.
 *  Cross-check: the 83 A days derived from the same Trivory read match the
 *  AP CS A course's A_DAYS 1:1. Re-check Trivory if snow make-up days
 *  shift the alternation. */
export const B_DAYS: string[] = [
  // September 2026 (first student day of the year is Aug 31, an A day)
  '2026-09-01', '2026-09-03', '2026-09-08', '2026-09-10', '2026-09-14',
  '2026-09-16', '2026-09-18', '2026-09-22', '2026-09-24', '2026-09-28',
  '2026-09-30',
  // October 2026 (no school Oct 9 + Oct 14; Oct 12 is a Flex A day)
  '2026-10-02', '2026-10-06', '2026-10-08', '2026-10-13', '2026-10-16',
  '2026-10-20', '2026-10-22', '2026-10-26', '2026-10-28',
  // November 2026 (Veterans Day Nov 11; Thanksgiving week Nov 23-27 off)
  '2026-11-03', '2026-11-05', '2026-11-09', '2026-11-12', '2026-11-16',
  '2026-11-18', '2026-11-20',
  // December 2026 (winter break starts after Dec 18; Dec 21+ off)
  '2026-12-01', '2026-12-03', '2026-12-07', '2026-12-09', '2026-12-11',
  '2026-12-15', '2026-12-17',
  // January 2027 (MLK Jan 18 off; finals Jan 20-22 run the A/B alternation;
  // Jan 25-26 are semester-break non-student days)
  '2027-01-04', '2027-01-06', '2027-01-08', '2027-01-12', '2027-01-14',
  '2027-01-19', '2027-01-21', '2027-01-28',
  // February 2027 (Presidents Day Feb 15 off; no February break this year)
  '2027-02-01', '2027-02-03', '2027-02-05', '2027-02-09', '2027-02-11',
  '2027-02-16', '2027-02-18', '2027-02-22', '2027-02-24', '2027-02-26',
  // March 2027 (Mar 3 off; spring break Mar 22-26)
  '2027-03-02', '2027-03-05', '2027-03-09', '2027-03-11', '2027-03-15',
  '2027-03-17', '2027-03-19', '2027-03-30',
  // April 2027 (no April break this year; Create PT due Apr 30)
  '2027-04-01', '2027-04-07', '2027-04-09', '2027-04-13', '2027-04-15',
  '2027-04-19', '2027-04-21', '2027-04-23', '2027-04-27', '2027-04-29',
  // May 2027 (the AP exam, May 14, is an A day - not a class day)
  '2027-05-03', '2027-05-05', '2027-05-07', '2027-05-11', '2027-05-13',
  '2027-05-17', '2027-05-19', '2027-05-21', '2027-05-25', '2027-05-27',
  // June 2027 (June finals Jun 4-8 have no A/B label; Jun 3 is the last B day)
  '2027-06-01', '2027-06-03',
];

/** Calendar notes for pace.html (events on teaching days). */
export const DAY_NOTES: Record<string, string> = {
  '2026-09-01': 'First B day of the year. Course tour, syllabus, Scratch accounts, first sprite.',
  '2026-09-14': 'Unity begins: fork cs-curriculum-main, clone it, press Play.',
  '2026-11-20': 'Last class before Thanksgiving week (Nov 23-27 off).',
  '2026-12-17': 'Last class before winter break. Wrap up the Semester 1 project.',
  '2027-01-04': 'Back from break. 3D Marble Madness begins.',
  '2027-01-21': 'Last B day of Semester 1 (no final exam) — Marble Madness Showcase & studio wrap.',
  '2027-01-28': 'Semester 2 begins.',
  '2027-03-19': 'Last class before spring break (Mar 22-26).',
  '2027-04-29': 'Create PT is due TOMORROW, Apr 30, 11:59 PM ET - submit as final today.',
  '2027-05-13': 'Exam eve - logistics, strategy, early night. The exam is tomorrow morning.',
  '2027-05-14': 'AP CSP EXAM, 8:00 AM, Session 1. Not a B day - report per IBW instructions.',
  '2027-06-03': 'Last B day of the year. June finals run Jun 4-8; your final meets on your block.',
};

export type EntryKind =
  | 'launch' | 'lesson' | 'studio' | 'jam' | 'cpt' | 'clinic'
  | 'test' | 'eve' | 'exam' | 'season2';

export interface SequenceEntry {
  /** ISO date (a B day; except the exam milestone, which may be an A day) */
  d: string;
  kind: EntryKind;
  /** lesson group label, e.g. "1.4" or "J1" */
  group: string;
  /** 1-6 (phase) */
  phase: number;
  /** CED topic families covered (CRD-1, DAT-2, AAP-3, ...) */
  ced: string[];
  title: string;
  /** lesson file ids taught on this day, in order */
  lessons: string[];
  note?: string;
}

export const SEQUENCE: SequenceEntry[] = [
  // ---------------- PHASE 1: Scratch warm-up + The Overworld ----------------
  // The first two weeks (Sep 1-10, four B days) are the Scratch
  // get-to-know-you starter project. The first Unity project begins Sep 14.
  // Unit 1 is front-loaded: the teacher demonstrates 1.1-1.3 live in about
  // fifteen minutes and the class goes straight into 1.4, so the whole unit
  // lands in two B days. Unit 2 then moves up into the freed Sep 18/22/24
  // days, which is exactly the room it needs: its four lessons now each get
  // their own day instead of 2.2 and 2.3 sharing one, and two studio days
  // (2.5/2.6) follow on Unit 2's former slots. Unit 3 onward is unchanged.
  // To keep every later lesson in the year, two lighter lesson pairs still
  // share a single B day: 6.3+6.4 and 7.5+7.6.
  { d: '2026-09-01', kind: 'launch', group: '0.1', phase: 1, ced: ['CRD-1', 'CRD-2'],
    title: 'Scratch Starter 1: Course Tour & First Sprites', lessons: [],
    note: 'First 45 min: course tour, how this site works, lab rules. Then Scratch accounts and the first sprite of your get-to-know-you project.' },
  { d: '2026-09-03', kind: 'lesson', group: '0.2', phase: 1, ced: ['CRD-2'],
    title: 'Scratch Starter 2: Motion, Loops & Your Scene', lessons: [] },
  { d: '2026-09-08', kind: 'lesson', group: '0.3', phase: 1, ced: ['CRD-2'],
    title: 'Scratch Starter 3: Events, Sound & Iteration', lessons: [],
    note: 'Two weeks of Scratch: the same building blocks as Unity, zero environment overhead.' },
  { d: '2026-09-10', kind: 'lesson', group: '0.4', phase: 1, ced: ['CRD-1', 'CRD-2'],
    title: 'Scratch Starter 4: Gallery Walk', lessons: [],
    note: 'Showcase and names. Next B day the real engine starts.' },
  { d: '2026-09-14', kind: 'launch', group: '1.1', phase: 1, ced: ['CRD-1', 'CRD-2'],
    title: 'Unity Launch: Fork, Clone, Press Play - then Movement', lessons: ['1.1', '1.2', '1.3', '1.4'],
    note: 'Unity begins. The teacher demos the fork, the clone and the editor tour live in about fifteen minutes; 1.1-1.3 are the written version for anyone who needs to catch up on their own. The real build today is 1.4 - getting the player moving in the overworld.' },
  { d: '2026-09-16', kind: 'lesson', group: '1.5', phase: 1, ced: ['AAP-1', 'AAP-2'],
    title: 'Movement II & Animation States', lessons: ['1.5', '1.6'],
    note: 'Choose the movement method this game actually needs, tune it, then drive the Animator with IsWalking, WalkDir and Attack.' },
  { d: '2026-09-18', kind: 'lesson', group: '2.1', phase: 1, ced: ['AAP-3', 'CRD-2'],
    title: 'Coins: Triggers, Tags & Your First Stat', lessons: ['2.1'],
    note: 'The physics engine switches on. Nothing in this project has a collider or a rigidbody - today you give the player a body, and find out that it changes the whole game.' },
  { d: '2026-09-22', kind: 'lesson', group: '2.2', phase: 1, ced: ['AAP-3', 'AAP-2', 'CRD-2'],
    title: 'Spikes: Physics, Damage & Death', lessons: ['2.2'],
    note: 'The pivotal lesson of the unit. A solid spike reveals that transform.Translate has made your character a ghost - so you choose a movement method you can live with all year, then build health and death on top of it.' },
  { d: '2026-09-24', kind: 'lesson', group: '2.3', phase: 1, ced: ['AAP-3', 'AAP-2'],
    title: 'Healing Pickups & the Max-Health Cap', lessons: ['2.3'],
    note: 'Your first selection rule. A value with a ceiling needs a rule, not just arithmetic.' },
  { d: '2026-09-28', kind: 'lesson', group: '2.4', phase: 1, ced: ['CRD-2'],
    title: 'Prefabs, Spawning & Playtesting', lessons: ['2.4'],
    note: 'One working object becomes a whole level, and you run the playtest ritual that ends every jam for the rest of the year.' },
  { d: '2026-09-30', kind: 'studio', group: '2.5', phase: 1, ced: ['AAP-2', 'AAP-3', 'CRD-2'],
    title: 'Physics & Stats Studio: Catch Up and Tune', lessons: ['2.5'],
    note: 'The heaviest unit gets a day to settle. Finish 2.1-2.4 if you are behind, re-tune your movement now that a physics body is doing the work, and fix the top item from your playtest notes.' },
  { d: '2026-10-02', kind: 'studio', group: '2.6', phase: 1, ced: ['CRD-2', 'AAP-2'],
    title: 'Unit 2 Review + Second Playtest', lessons: ['2.6'],
    note: 'Swap seats and playtest again now that your fixes have landed. Compare the two sheets - did the fix actually work? Close the unit by demonstrating your spike, your potion and your death rule.' },
  { d: '2026-10-06', kind: 'lesson', group: '3.1', phase: 1, ced: ['AAP-2'],
    title: 'The Turret: Distance & the Detection Radius', lessons: ['3.1'] },
  { d: '2026-10-08', kind: 'lesson', group: '3.2', phase: 1, ced: ['AAP-2'],
    title: 'Projectiles: Instantiate, Fire, Destroy', lessons: ['3.2'] },
  { d: '2026-10-13', kind: 'lesson', group: '3.3', phase: 1, ced: ['AAP-2'],
    title: 'Fire Rate: Cooldowns & Time', lessons: ['3.3'] },
  { d: '2026-10-16', kind: 'lesson', group: '3.4', phase: 1, ced: ['CRD-2'],
    title: 'Projectile Damage, Tuning & Playtest', lessons: ['3.4'] },
  { d: '2026-10-20', kind: 'lesson', group: '4.1', phase: 1, ced: ['AAP-2'],
    title: 'The Enemy: Patrol', lessons: ['4.1'] },
  { d: '2026-10-22', kind: 'lesson', group: '4.2', phase: 1, ced: ['AAP-2', 'CRD-2'],
    title: 'Enemy Animation: A Different State Machine', lessons: ['4.2'] },
  { d: '2026-10-26', kind: 'lesson', group: '4.3', phase: 1, ced: ['AAP-2'],
    title: 'Chase: The Aggro Radius', lessons: ['4.3'] },
  { d: '2026-10-28', kind: 'lesson', group: '4.4', phase: 1, ced: ['AAP-2'],
    title: 'Attack: Close-Range Contact Damage', lessons: ['4.4'] },
  { d: '2026-11-03', kind: 'lesson', group: '4.5', phase: 1, ced: ['AAP-2'],
    title: 'The Jump: Getting the Player Off the Ground', lessons: ['4.5'],
    note: 'The cave opens early: gravity for one scene, one key press and one impulse. The enemy state machine waits.' },
  { d: '2026-11-05', kind: 'lesson', group: '5.1', phase: 1, ced: ['AAP-1', 'CRD-2'],
    title: 'The Axe: Item Pickups & Inventory Bools', lessons: ['5.1'] },
  { d: '2026-11-09', kind: 'lesson', group: '5.2', phase: 1, ced: ['AAP-2', 'CRD-2'],
    title: 'The Door: Opening It with Events', lessons: ['5.2'] },
  { d: '2026-11-12', kind: 'lesson', group: '5.3', phase: 1, ced: ['AAP-1', 'CRD-2'],
    title: 'Into the Cave: Scenes, Persistence & the Refactor', lessons: ['5.3'],
    note: 'The architectural payoff. Leaving the overworld destroys every stat the student owns, because a scene load replaces rather than loses. They refactor stats out of PlayerController into the StatManager singleton that has been an empty stub since Unit 2, guard against duplicates, and put the HUD where the game begins.' },

  // ---------------- PHASE 2: The Cave (Units 6-8) ----------------
  { d: '2026-11-16', kind: 'lesson', group: '6.1', phase: 2, ced: ['AAP-2'],
    title: 'Gravity & Jump: The First Flick', lessons: ['6.1'] },
  { d: '2026-11-18', kind: 'lesson', group: '6.2', phase: 2, ced: ['AAP-2'],
    title: 'Ground Checks: No Infinite Jumps', lessons: ['6.2'] },
  { d: '2026-11-20', kind: 'lesson', group: '6.3', phase: 2, ced: ['AAP-2'],
    title: 'Jump Feel & Double Jump', lessons: ['6.3', '6.4'] },
  { d: '2026-12-01', kind: 'studio', group: '6.5', phase: 2, ced: ['CRD-2'],
    title: 'Platforming Studio: The Gauntlet', lessons: ['6.5'],
    note: 'Back from Thanksgiving week. Studio day: build the Gauntlet.' },
  { d: '2026-12-03', kind: 'lesson', group: '7.1', phase: 2, ced: ['CRD-2'],
    title: 'Tilemaps: The Level Editor', lessons: ['7.1'],
    note: 'Today you learn to build worlds.' },
  { d: '2026-12-07', kind: 'lesson', group: '7.2', phase: 2, ced: ['CRD-2'],
    title: 'Tile Collision, Layers & Sorting', lessons: ['7.2'] },
  { d: '2026-12-09', kind: 'lesson', group: '7.3', phase: 2, ced: ['AAP-2'],
    title: 'Ladders I: The Climbing State', lessons: ['7.3'] },
  { d: '2026-12-11', kind: 'lesson', group: '7.4', phase: 2, ced: ['AAP-2'],
    title: 'Ladders II: Mounts, Tops & Polish', lessons: ['7.4'] },
  { d: '2026-12-15', kind: 'studio', group: '7.5', phase: 2, ced: ['CRD-2'],
    title: 'Design a Big Cave + Level Studio I', lessons: ['7.5', '7.6'] },
  { d: '2026-12-17', kind: 'studio', group: '7.7', phase: 2, ced: ['CRD-2'],
    title: 'Level Studio II + Cross-Playtest', lessons: ['7.7'],
    note: 'Last class before winter break - your cave is playable before you go.' },
  { d: '2027-01-04', kind: 'launch', group: '8.1', phase: 2, ced: ['CRD-2', 'AAP-1'],
    title: 'Marble Madness: 3D Roll-a-Ball & Follow Camera', lessons: ['8.1'],
    note: 'Fresh 3D project using primitives and Materials. 15-min demo on Rigidbody AddForce + offset camera, then 70 min to build.' },
  { d: '2027-01-06', kind: 'lesson', group: '8.2', phase: 2, ced: ['AAP-2', 'CRD-2'],
    title: 'Pickups, Win Rule & Fall-Off Respawn', lessons: ['8.2'] },
  { d: '2027-01-08', kind: 'lesson', group: '8.3', phase: 2, ced: ['AAP-2', 'CRD-2'],
    title: 'Transform Obstacles I: Windmills & Spinners', lessons: ['8.3'] },
  { d: '2027-01-12', kind: 'lesson', group: '8.4', phase: 2, ced: ['AAP-2', 'AAP-3'],
    title: 'Transform Obstacles II: Elevators, Portals & Boosts', lessons: ['8.4'] },
  { d: '2027-01-14', kind: 'studio', group: '8.5', phase: 2, ced: ['CRD-2', 'AAP-1'],
    title: 'Course Studio: Checkpoints, Timer & Multi-Stage Design', lessons: ['8.5'] },
  { d: '2027-01-19', kind: 'studio', group: '8.6', phase: 2, ced: ['CRD-2'],
    title: 'Marble Madness: Silent Playtest & Tuning', lessons: ['8.6'] },
  { d: '2027-01-21', kind: 'studio', group: '8.7', phase: 2, ced: ['CRD-2', 'AAP-2'],
    title: 'Marble Madness Showcase & Studio Wrap', lessons: ['8.7'],
    note: 'No Semester 1 final exam — finish polishing and run the Marble Madness showcase.' },

  // ---------------- PHASE 3: Data & Systems (Unit 9) ----------------
  { d: '2027-01-28', kind: 'lesson', group: '9.1', phase: 3, ced: ['DAT-1'],
    title: 'Binary: How Numbers Live in Memory', lessons: ['9.1'] },
  { d: '2027-02-01', kind: 'lesson', group: '9.2', phase: 3, ced: ['DAT-1'],
    title: 'Hex, RGB & Data Abstraction', lessons: ['9.2'] },
  { d: '2027-02-03', kind: 'lesson', group: '9.3', phase: 3, ced: ['DAT-1'],
    title: 'Compression: Lossy vs Lossless', lessons: ['9.3'] },
  { d: '2027-02-05', kind: 'lesson', group: '9.4', phase: 3, ced: ['DAT-2'],
    title: 'Your Scene Is Data: Metadata & Files', lessons: ['9.4'] },
  { d: '2027-02-09', kind: 'lesson', group: '9.5', phase: 3, ced: ['DAT-2'],
    title: 'Datasets: Insights from Playtest Data', lessons: ['9.5'] },
  { d: '2027-02-11', kind: 'lesson', group: '9.6', phase: 3, ced: ['DAT-2', 'IOC-1'],
    title: 'Bias, Filtering & Fair Data', lessons: ['9.6'] },
  { d: '2027-02-16', kind: 'lesson', group: '9.7', phase: 3, ced: ['CSN-1'],
    title: 'Computer Systems: What Runs Your Game', lessons: ['9.7'] },
  { d: '2027-02-18', kind: 'lesson', group: '9.8', phase: 3, ced: ['CSN-2'],
    title: 'The Internet: Packets, Routing & DNS', lessons: ['9.8'] },
  { d: '2027-02-22', kind: 'lesson', group: '9.9', phase: 3, ced: ['CSN-2'],
    title: 'Encryption: Keys, TLS & Public Key', lessons: ['9.9'] },
  { d: '2027-02-24', kind: 'lesson', group: '9.10', phase: 3, ced: ['IOC-1', 'CRD-1'],
    title: 'Impact, Ethics & Licenses (Your Fork!)', lessons: ['9.10'] },

  // ---------------- PHASE 4: 3D Lists & Loops (Unit 10) ----------------
  { d: '2027-02-26', kind: 'jam', group: '10.1', phase: 4, ced: ['AAP-1', 'CRD-2'],
    title: '3D Simon Says: Pads, Integer Lists & Input', lessons: ['10.1a'],
    note: 'Build 1 of Unit 10: a clean 3D memory game powered by List<int>.' },
  { d: '2027-03-02', kind: 'jam', group: '10.1', phase: 4, ced: ['AAP-2', 'AAP-3'],
    title: '3D Simon Says: Playing Patterns with for Loops', lessons: ['10.1b'] },
  { d: '2027-03-05', kind: 'jam', group: '10.1', phase: 4, ced: ['AAP-2', 'CRD-2'],
    title: '3D Simon Says: Checking Moves, Audio & Twists', lessons: ['10.1c'] },
  { d: '2027-03-09', kind: 'jam', group: '10.1', phase: 4, ced: ['CRD-2'],
    title: '3D Simon Says: Playtest & Showcase', lessons: ['10.1d'] },
  { d: '2027-03-11', kind: 'jam', group: '10.2', phase: 4, ced: ['AAP-1', 'CRD-2'],
    title: '3D Snake: Grid Step Timer & Turning', lessons: ['10.2a'],
    note: 'Build 2 of Unit 10: a 3D Snake arena where a List<Transform> grows at runtime.' },
  { d: '2027-03-15', kind: 'jam', group: '10.2', phase: 4, ced: ['AAP-1', 'AAP-2'],
    title: '3D Snake: Food Spawning & Growing a Segment List', lessons: ['10.2b'] },
  { d: '2027-03-17', kind: 'jam', group: '10.2', phase: 4, ced: ['AAP-2', 'AAP-3'],
    title: '3D Snake: The Reverse for Loop Tail', lessons: ['10.2c'] },
  { d: '2027-03-19', kind: 'jam', group: '10.2', phase: 4, ced: ['AAP-2', 'CRD-2'],
    title: '3D Snake: Walls, Self-Hit & Clean Restart', lessons: ['10.2d'],
    note: 'Last class before spring break — playable growing 3D snake before you go.' },
  { d: '2027-03-30', kind: 'jam', group: '10.2', phase: 4, ced: ['CRD-2'],
    title: '3D Snake Studio I: Obstacles, Portals & Power-Ups', lessons: ['10.2e'],
    note: 'Back from spring break. Add your own 3D arena twists.' },
  { d: '2027-04-01', kind: 'jam', group: '10.2', phase: 4, ced: ['AAP-3', 'AAP-2'],
    title: '3D Snake Studio II: Create-PT Procedure Refactor', lessons: ['10.2f'] },
  { d: '2027-04-07', kind: 'jam', group: '10.2', phase: 4, ced: ['CRD-2'],
    title: '3D Snake: Silent Playtest & Tuning', lessons: ['10.2g'] },
  { d: '2027-04-09', kind: 'jam', group: '10.2', phase: 4, ced: ['CRD-2', 'AAP-1'],
    title: '3D Snake Showcase & Create PT Bridge', lessons: ['10.2h'] },

  // ---------------- PHASE 5: Create PT & the Exam (Unit 11) ----------------
  { d: '2027-04-13', kind: 'cpt', group: 'CPT', phase: 5, ced: ['CRD-2'],
    title: 'Create PT Launch: Pick Your Program', lessons: ['11.1a'],
    note: 'Section II: 30% of your AP score (shared with the written responses), 9 hours of in-class time, due Apr 30. Start planning today.' },
  { d: '2027-04-15', kind: 'cpt', group: 'CPT', phase: 5, ced: ['AAP-1'],
    title: 'Create PT: Build Day 1', lessons: ['11.1b'] },
  { d: '2027-04-19', kind: 'cpt', group: 'CPT', phase: 5, ced: ['AAP-2'],
    title: 'Create PT: Build Day 2', lessons: ['11.1c'] },
  { d: '2027-04-21', kind: 'cpt', group: 'CPT', phase: 5, ced: ['AAP-3'],
    title: 'Create PT: Build Day 3', lessons: ['11.1d'] },
  { d: '2027-04-23', kind: 'cpt', group: 'CPT', phase: 5, ced: ['AAP-2'],
    title: 'Create PT: Build Day 4 + List Check', lessons: ['11.1e'] },
  { d: '2027-04-27', kind: 'cpt', group: 'CPT', phase: 5, ced: ['CRD-2'],
    title: 'Create PT: Video + PPR', lessons: ['11.2a'] },
  { d: '2027-04-29', kind: 'cpt', group: 'CPT', phase: 5, ced: ['CRD-2'],
    title: 'Create PT: Submit as Final', lessons: ['11.2b'] },
  { d: '2027-05-03', kind: 'clinic', group: 'E1', phase: 5, ced: ['CRD-2', 'AAP-2'],
    title: 'Written-Response Practice (PPR in hand)', lessons: ['11.3'] },
  { d: '2027-05-05', kind: 'clinic', group: 'E2', phase: 5, ced: ['AAP-1', 'AAP-2', 'AAP-3'],
    title: 'MC Strategy + Practice Set 1', lessons: ['11.4a'] },
  { d: '2027-05-07', kind: 'clinic', group: 'E3', phase: 5, ced: ['DAT-1', 'DAT-2', 'CSN-1', 'CSN-2'],
    title: 'MC Practice 2: Data & Networks', lessons: ['11.4b'] },
  { d: '2027-05-11', kind: 'clinic', group: 'E4', phase: 5, ced: ['CRD-1', 'CRD-2', 'IOC-1'],
    title: 'MC Practice 3 + Written-Response Drill', lessons: ['11.4c'] },
  { d: '2027-05-13', kind: 'eve', group: 'VE', phase: 5, ced: [],
    title: 'Exam Eve: Logistics & Strategy', lessons: ['11.5'] },
  { d: '2027-05-14', kind: 'exam', group: 'EX', phase: 5, ced: [],
    title: 'THE AP CSP EXAM: 8:00 AM, Session 1', lessons: [],
    note: 'Not a B day - the exam is Friday morning. 70 multiple-choice questions (120 min) + 2 written-response questions (60 min) in Bluebook. You have trained for this since September.' },

  // ---------------- PHASE 6: 3D Tower Defense (Unit 12) ----------------
  { d: '2027-05-17', kind: 'jam', group: '12.1', phase: 6, ced: ['AAP-1', 'CRD-2'],
    title: '3D Tower Defense: Map & Waypoint Pathing', lessons: ['12.1a'],
    note: 'The AP exam is behind you. Final 3D project: a full 3D Tower Defense built from primitives.' },
  { d: '2027-05-19', kind: 'jam', group: '12.1', phase: 6, ced: ['AAP-1', 'AAP-2'],
    title: '3D Tower Defense: Wave Spawner & Active Enemy List', lessons: ['12.1b'] },
  { d: '2027-05-21', kind: 'jam', group: '12.1', phase: 6, ced: ['AAP-2', 'AAP-3'],
    title: '3D Tower Defense: Turret Targeting Loop', lessons: ['12.1c'] },
  { d: '2027-05-25', kind: 'jam', group: '12.1', phase: 6, ced: ['AAP-2', 'CRD-2'],
    title: '3D Tower Defense: Projectiles, Gold & Click-to-Build', lessons: ['12.1d'] },
  { d: '2027-05-27', kind: 'jam', group: '12.1', phase: 6, ced: ['CRD-2'],
    title: '3D Tower Defense Studio: Tower Types & Escalating Waves', lessons: ['12.1e'] },
  { d: '2027-06-01', kind: 'jam', group: '12.1', phase: 6, ced: ['CRD-2'],
    title: '3D Tower Defense: Playtest & Balance Pass', lessons: ['12.1f'] },
  { d: '2027-06-03', kind: 'season2', group: '12.1', phase: 6, ced: ['CRD-1', 'CRD-2'],
    title: '3D Tower Defense Showcase & Year-End Retro', lessons: ['12.1g'],
    note: 'Last B day of the year. Compare your September commit to today — then celebrate.' },
];

export interface Phase {
  name: string;
  ced: string;
  weight: string;
  span: string;
  units: string;
  color: string;
}

export const PHASES: Record<number, Phase> = {
  1: { name: 'Phase 1: Scratch + The Overworld', ced: 'CED AAP + CRD', weight: 'Scratch get-to-know-you starter, then Unity fundamentals, Units 1-5',
       span: 'Sep 1 - Nov 12', units: 'Scratch starter + Units 1-5', color: 'discovery' },
  2: { name: 'Phase 2: The Cave & 3D Marble Madness', ced: 'CED AAP + CRD', weight: 'Platformer + 3D Marble Madness, Units 6-8',
       span: 'Nov 16 - Jan 21', units: 'Units 6-8', color: 'basic-app' },
  3: { name: 'Phase 3: Data & Systems', ced: 'CED DAT + CSN + IOC', weight: 'Interactive AP CSP labs: binary, compression, datasets, systems, internet, encryption, impact — Unit 9',
       span: 'Jan 28 - Feb 24', units: 'Unit 9', color: 'expand-app' },
  4: { name: 'Phase 4: 3D Lists & Loops', ced: 'CED AAP + CRD', weight: '3D Simon Says + 3D Snake (List<T>, loops, procedures), Unit 10',
       span: 'Feb 26 - Apr 9', units: 'Unit 10', color: 'rpg' },
  5: { name: 'Phase 5: Create PT & the Exam', ced: 'CED CRD + AAP', weight: 'Create PT 30% + end-of-course exam 70%',
       span: 'Apr 13 - May 14', units: 'Unit 11', color: 'hybrid' },
  6: { name: 'Phase 6: 3D Tower Defense', ced: 'Post-exam', weight: 'Post-exam 3D Tower Defense capstone, Unit 12',
       span: 'May 17 - Jun 3', units: 'Unit 12', color: 'assessment' },
};

/** CED topic families (Fall 2023 CED, current) for the coverage matrix. */
export const CED_TOPICS: Record<string, string> = {
  'CRD-1': 'Creative Development - Collaboration & Legal/Ethical Concerns',
  'CRD-2': 'Creative Development - Program Purpose, Design & Testing',
  'DAT-1': 'Data - Binary, Representation & Compression',
  'DAT-2': 'Data - Programs, Metadata, Insights & Bias',
  'AAP-1': 'Algorithms & Programming - Variables, Expressions & Data Abstraction',
  'AAP-2': 'Algorithms & Programming - Algorithms, Selection & Iteration',
  'AAP-3': 'Algorithms & Programming - Procedures & Abstraction',
  'CSN-1': 'Computer Systems & Networks - Devices, Bandwidth, Fault Tolerance',
  'CSN-2': 'Computer Systems & Networks - The Internet & Encryption',
  'IOC-1': 'Impact of Computing - Effects, Equity, Privacy & Law',
};

export const KIND_LABEL: Record<EntryKind, string> = {
  launch: 'Launch', lesson: 'Lesson', studio: 'Studio', jam: 'Jam',
  cpt: 'Create PT', clinic: 'Clinic', test: 'Final', eve: 'Exam Eve',
  exam: 'EXAM', season2: 'Season 2',
};

// ---------------------------------------------------------------------------
// Derived values (computed at build time - always in sync).
// ---------------------------------------------------------------------------

/** Canonical lesson order: phase order, then within-day order (the teaching
 *  sequence - the source of truth for every lesson page's prev/next links).
 *  Note 12.1/12.2 (Season 2 jams) intentionally teach after 11.x: the chain
 *  reflects the teaching order, not the numeric order. */
export const LESSON_CHAIN: string[] = (() => {
  const chain: string[] = [];
  for (const e of SEQUENCE) {
    for (const lid of e.lessons) {
      if (!chain.includes(lid)) chain.push(lid);
    }
  }
  return chain;
})();

/** Lesson ids grouped by phase, first appearance order. */
export function phaseLessons(phase: number): string[] {
  const out: string[] = [];
  for (const e of SEQUENCE) {
    if (e.phase !== phase) continue;
    for (const lid of e.lessons) if (!out.includes(lid)) out.push(lid);
  }
  return out;
}

/** Sequence entries grouped by phase, in calendar order. */
export function phaseEntries(phase: number): SequenceEntry[] {
  return SEQUENCE.filter((e) => e.phase === phase);
}

/** First sequence entry that teaches a given CED topic family. */
export function firstTeaching(topic: string): SequenceEntry | undefined {
  return SEQUENCE.find((e) => e.ced.includes(topic));
}

/** All CED topic families covered somewhere in the sequence. */
export function coveredTopics(): Set<string> {
  return new Set(SEQUENCE.flatMap((e) => e.ced));
}

/** All class days (B days + the finals-day B). */
export function courseDays(): string[] {
  return [...B_DAYS];
}

// ---------------------------------------------------------------------------
// Date formatting helpers (no dependencies).
// ---------------------------------------------------------------------------

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LONG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
const LONG_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "Tue Sep 1, 2026" - the pace.html table format. */
export function prettyDate(iso: string): string {
  const dt = parseIso(iso);
  return `${WEEKDAYS[dt.getUTCDay()]} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

/** "2026-09-01 (Tue)" - the PACING.md table format. */
export function mdDate(iso: string): string {
  const dt = parseIso(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())} (${WEEKDAYS[dt.getUTCDay()]})`;
}

/** "Sep 1" - the coverage matrix format. */
export function shortDate(iso: string): string {
  const dt = parseIso(iso);
  return `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

/** "Tue Nov 3" - compact weekday + month + day for the unified dashboard. */
export function compactDate(iso: string): string {
  const dt = parseIso(iso);
  return `${WEEKDAYS[dt.getUTCDay()]} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

/** "Friday, May 14, 2027" - long form for prose. */
export function longDate(iso: string): string {
  const dt = parseIso(iso);
  return `${LONG_WEEKDAYS[dt.getUTCDay()]}, ${LONG_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

/** "May 14, 2027" - medium form for prose. */
export function mediumDate(iso: string): string {
  const dt = parseIso(iso);
  return `${LONG_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

// Sanity: every sequence date is a course day (or the exam milestone), no duplicates.
const seqDays = SEQUENCE.map((e) => e.d);
if (new Set(seqDays).size !== seqDays.length) throw new Error('duplicate dates in SEQUENCE');
for (const e of SEQUENCE) {
  if (e.kind === 'exam') {
    if (e.d !== EXAM_DATE) throw new Error(`exam entry must be ${EXAM_DATE}`);
  } else if (!B_DAYS.includes(e.d)) {
    throw new Error(`sequence date ${e.d} is not a B day`);
  }
}
