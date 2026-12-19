import type { Project, ProjectCategory } from '../types/himmat';
import { PROJECT_IMAGES } from './projectImages';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Engineering',
  'Education',
  'Health',
  'Software',
  'Startups',
  'Arts',
];

export const HERO_WORKSHOP_IMAGE = {
  src: PROJECT_IMAGES.heroWorkshop,
  alt: 'Pakistani university students building prototypes in a sunlit workshop',
};

export const SEED_PROJECTS: Project[] = [
  {
    id: 'soorajdry-solar-dehydrator',
    title: 'SoorajDry: Solar Crop Dehydrator',
    creator: 'Ayesha Siddiqui',
    teamName: 'Hussain & Ayesha Lab Group',
    university: 'University of the Punjab',
    city: 'Lahore',
    category: 'Engineering',
    goalPkr: 250000,
    raisedPkr: 198000,
    backersCount: 42,
    daysLeft: 18,
    tagline: 'Solar drying cabinet that keeps fruit fresh without grid power.',
    description: 'A solar-powered cabinet helping small farms dry fruit cleanly off-grid.',
    story: [
      'Small orchards in southern Punjab lose fruit each summer to dust and power cuts.',
      'Our team built SoorajDry using local aluminum, collector glass, and food-safe wood trays.',
      'Funds cover two field units and a three-week orchard trial near Sargodha.',
    ],
    updates: [
      {
        id: 'upd-1',
        date: '12 Dec 2026',
        title: 'Drying speed up 38%',
        body: 'Sliced mango trays dried safely in 9.5 hours during courtyard tests.',
      },
      {
        id: 'upd-2',
        date: '02 Dec 2026',
        title: 'Food-grade trays finalized',
        body: 'Switched to washable kikar slats with stainless mesh bottoms.',
      },
    ],
    milestones: [
      { title: 'Thermal efficiency tests', target: 'Week 2', completed: true },
      { title: 'Tray and sensor upgrade', target: 'Week 5', completed: true },
      { title: 'Orchard field trial', target: 'Week 9', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.solarDehydrator,
    imageAlt: 'Two university students inspecting a solar crop dehydrator with fruit trays in Lahore',
    isSpotlight: true,
  },
  {
    id: 'saafpaani-water-sensor',
    title: 'SaafPaani: Water Quality Sensor',
    creator: 'Bilal Tariq',
    teamName: 'Karachi Water Hardware Collective',
    university: 'NED University',
    city: 'Karachi',
    category: 'Health',
    goalPkr: 180000,
    raisedPkr: 112000,
    backersCount: 29,
    daysLeft: 11,
    tagline: 'Pocket probe checking hostel water tanks in under two minutes.',
    description: 'A pocket sensor checking water tank safety in two minutes.',
    story: [
      'Hostels and homes often lack quick ways to test tank water after rain.',
      'SaafPaani packs pH, TDS, and turbidity probes into a rechargeable 3D-printed shell.',
      'Funds cover calibration solutions and twelve pilot units across Karachi.',
    ],
    updates: [
      {
        id: 'upd-sp-1',
        date: '14 Dec 2026',
        title: 'Waterproof shell test passed',
        body: 'Revision 2 PCB fits cleanly inside our gasket-sealed PETG housing.',
      },
    ],
    milestones: [
      { title: 'PCB and waterproof housing', target: 'Week 3', completed: true },
      { title: 'Municipal lab calibration', target: 'Week 6', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.waterSensor,
    imageAlt: 'Compact 3D-printed water quality sensor connected to a probe in a glass beaker',
  },
  {
    id: 'noor-braille-learn',
    title: 'Noor: Refreshable Braille Reader',
    creator: 'Hira Mahmood',
    teamName: 'Inclusive Devices Studio',
    university: 'NUST',
    city: 'Islamabad',
    category: 'Education',
    goalPkr: 220000,
    raisedPkr: 84500,
    backersCount: 21,
    daysLeft: 31,
    tagline: '3D-printed Braille tablet supporting English and Urdu lessons.',
    description: 'A low-cost Braille reader supporting both Urdu and English practice.',
    story: [
      'Imported Braille displays are too costly for most special education classrooms.',
      'Noor uses modular 3D-printed cells that teachers can repair with basic tools.',
      'Funds build five classroom pilot units for schools in Rawalpindi and Islamabad.',
    ],
    updates: [
      {
        id: 'upd-nr-1',
        date: '09 Dec 2026',
        title: '12,000 pin cycles passed',
        body: 'Our test cell kept crisp dot height across repeated resets.',
      },
    ],
    milestones: [
      { title: 'Actuator endurance test', target: 'Week 4', completed: true },
      { title: 'Five classroom pilot units', target: 'Week 8', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.brailleReader,
    imageAlt: '3D-printed refreshable Braille learning tablet next to engineering notebooks',
  },
  {
    id: 'mehfooz-campus-shuttle',
    title: 'Mehfooz: Offline Campus Shuttle App',
    creator: 'Hamza Raza',
    teamName: 'RouteStack Student Lab',
    university: 'LUMS',
    city: 'Lahore',
    category: 'Software',
    goalPkr: 140000,
    raisedPkr: 126000,
    backersCount: 54,
    daysLeft: 6,
    tagline: 'Offline shuttle timetable and safe-walk routes for campuses.',
    description: 'An offline app showing shuttle times and safe evening walkways.',
    story: [
      'Students often lose mobile signal when checking the last campus shuttle.',
      'Mehfooz saves shuttle schedules, safe paths, and emergency numbers right on phones.',
      'Funds cover beta hosting, accessibility audits, and QR route posters.',
    ],
    updates: [
      {
        id: 'upd-mh-1',
        date: '16 Dec 2026',
        title: '180 daily beta riders',
        body: 'Route lookups now load in under 1.5 seconds on 3G.',
      },
      {
        id: 'upd-mh-2',
        date: '05 Dec 2026',
        title: 'Night map theme added',
        body: 'Added high-contrast walkway lines for evening library commutes.',
      },
    ],
    milestones: [
      { title: 'Offline route sync', target: 'Week 2', completed: true },
      { title: 'Screen-reader accessibility audit', target: 'Week 5', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.campusSoftware,
    imageAlt: 'University student working on a campus transit map app on a laptop',
  },
  {
    id: 'khaakcraft-rice-packaging',
    title: 'KhaakCraft: Rice-Husk Packaging',
    creator: 'Sana Qureshi',
    teamName: 'KhaakCraft Ventures',
    university: 'IBA',
    city: 'Karachi',
    category: 'Startups',
    goalPkr: 350000,
    raisedPkr: 210000,
    backersCount: 38,
    daysLeft: 14,
    tagline: 'Biodegradable takeaway trays pressed from leftover Sindh rice husk.',
    description: 'Grease-resistant takeaway boxes pressed from leftover rice mill husk.',
    story: [
      'Rice mills burn tonnes of husk while cafes rely on single-use foam.',
      'Our molded blend holds hot food securely and composts within weeks.',
      'Funds cover press molds, safety testing, and 3,000 pilot trays.',
    ],
    updates: [
      {
        id: 'upd-kc-1',
        date: '11 Dec 2026',
        title: 'Hot-liquid test passed',
        body: 'Trays held 85°C broth for 60 minutes with no leaks.',
      },
    ],
    milestones: [
      { title: 'Material durability testing', target: 'Week 3', completed: true },
      { title: 'Aluminum press mold', target: 'Week 7', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.ricePackaging,
    imageAlt: 'Biodegradable shipping boxes and food trays made from golden rice husk',
  },
  {
    id: 'chaikhaana-folk-zines',
    title: 'ChaiKhaana: Courtyard Art Zines',
    creator: 'Zainab Fatima',
    teamName: 'ChaiKhaana Print Collective',
    university: 'NCA',
    city: 'Lahore',
    category: 'Arts',
    goalPkr: 95000,
    raisedPkr: 76000,
    backersCount: 47,
    daysLeft: 9,
    tagline: 'Hand-bound zines documenting carved tiles and old Lahore courtyards.',
    description: 'Hand-bound zines preserving old Lahore tilework and artisan stories.',
    story: [
      'Historic havelis and tile facades in old Lahore are fading fast.',
      'Four printmaking students inked forty patterns paired with local artisan interviews.',
      'Funds cover recycled cotton paper, soy inks, and a teacher workshop.',
    ],
    updates: [
      {
        id: 'upd-ck-1',
        date: '15 Dec 2026',
        title: 'Test proofs approved',
        body: 'First 20 proof sheets printed crisply on matte cotton stock.',
      },
    ],
    milestones: [
      { title: '40 archival field sketches', target: 'Week 2', completed: true },
      { title: 'Print 300 numbered copies', target: 'Week 5', completed: false },
    ],
    imageUrl: PROJECT_IMAGES.folkZines,
    imageAlt: 'Hand-bound illustrated art zines with Pakistani geometric courtyard motifs',
  },
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function getFundingPercent(raised: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((raised / goal) * 100));
}

export function getProjectFundingStatus(project: {
  raisedPkr: number;
  goalPkr: number;
  daysLeft: number;
}): { isClosed: boolean; shortReason: string; explanation: string } {
  if (project.goalPkr > 0 && project.raisedPkr >= project.goalPkr) {
    return {
      isClosed: true,
      shortReason: 'Goal reached',
      explanation: 'This project has reached its goal.',
    };
  }
  if (project.daysLeft <= 0) {
    return {
      isClosed: true,
      shortReason: 'Ended',
      explanation: 'This campaign has ended.',
    };
  }
  return {
    isClosed: false,
    shortReason: '',
    explanation: '',
  };
}
