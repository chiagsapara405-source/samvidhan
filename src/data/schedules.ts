import type { ConstitutionSchedule } from '@/types/constitution';

/**
 * Metadata for the twelve Schedules of the Constitution of India.
 * Titles and subject descriptions follow the Legislative Department's sixth
 * pocket-size English-Hindi diglot edition (as on 1 May 2026). Full text is
 * stored separately in `schedule-content.ts`.
 */
export const constitutionSchedules: ConstitutionSchedule[] = [
  {
    id: 'first',
    number: 1,
    name: 'First Schedule',
    title: 'The States and the Union territories',
    description:
      'The States and the Union territories, with the territories of each State and Union territory.',
    articleReference: '[Articles 1 and 4]',
    subjects: ['States', 'Union territories', 'territories', 'Andhra Pradesh', 'Delhi', 'Ladakh'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '253–262',
    textStatus: 'verified',
  },
  {
    id: 'second',
    number: 2,
    name: 'Second Schedule',
    title: 'Provisions as to the President and the Governors of States',
    description:
      'Salaries, allowances and conditions of service for the President, Governors, presiding officers, judges and the Comptroller and Auditor-General of India. Parts A to E.',
    articleReference:
      '[Articles 59(3), 65(3), 75(6), 97, 125, 148(3), 158(3), 164(5), 186 and 221]',
    subjects: [
      'President',
      'Governors',
      'Speaker',
      'Deputy Speaker',
      'judges',
      'Supreme Court',
      'High Courts',
      'Comptroller and Auditor-General',
      'salaries',
      'allowances',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '263–268',
    textStatus: 'verified',
  },
  {
    id: 'third',
    number: 3,
    name: 'Third Schedule',
    title: 'Forms of Oaths or Affirmations',
    description:
      'Forms of oaths and affirmations for ministers, members of Parliament and State Legislatures, judges and other constitutional office-holders.',
    articleReference: '[Articles 75(4), 99, 124(6), 148(2), 164(3), 188 and 219]',
    subjects: ['oaths', 'affirmations', 'ministers', 'Parliament', 'judges', 'office'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '269–272',
    textStatus: 'verified',
  },
  {
    id: 'fourth',
    number: 4,
    name: 'Fourth Schedule',
    title: 'Allocation of seats in the Council of States',
    description: 'Seats allotted to each State and Union territory in the Council of States.',
    articleReference: '[Articles 4(1) and 80(2)]',
    subjects: ['Council of States', 'Rajya Sabha', 'seats', 'States', 'Union territories'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '273–275',
    textStatus: 'verified',
  },
  {
    id: 'fifth',
    number: 5,
    name: 'Fifth Schedule',
    title:
      'Provisions as to the Administration and Control of Scheduled Areas and Scheduled Tribes',
    description: 'Administration and control of Scheduled Areas and Scheduled Tribes.',
    articleReference: '[Article 244(1)]',
    subjects: [
      'Scheduled Areas',
      'Scheduled Tribes',
      'tribal areas',
      'Governor',
      'Tribes Advisory Council',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '276–279',
    textStatus: 'verified',
  },
  {
    id: 'sixth',
    number: 6,
    name: 'Sixth Schedule',
    title:
      'Provisions as to the Administration of Tribal Areas in the States of Assam, Meghalaya, Tripura and Mizoram',
    description:
      'Administration of tribal areas in Assam, Meghalaya, Tripura and Mizoram through District Councils and Regional Councils.',
    articleReference: '[Articles 244(2) and 275(1)]',
    subjects: [
      'tribal areas',
      'Assam',
      'Meghalaya',
      'Tripura',
      'Mizoram',
      'District Councils',
      'Regional Councils',
      'autonomous districts',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '280–309',
    textStatus: 'verified',
  },
  {
    id: 'seventh',
    number: 7,
    name: 'Seventh Schedule',
    title: 'Union List, State List and Concurrent List',
    description:
      'List I (Union List), List II (State List) and List III (Concurrent List) of subjects on which Parliament and State Legislatures may make laws.',
    articleReference: '(Article 246)',
    subjects: [
      'Union List',
      'State List',
      'Concurrent List',
      'List I',
      'List II',
      'List III',
      'legislative powers',
      'Parliament',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '310–324',
    textStatus: 'verified',
  },
  {
    id: 'eighth',
    number: 8,
    name: 'Eighth Schedule',
    title: 'Languages',
    description: 'The languages listed in the Eighth Schedule of the Constitution.',
    articleReference: '[Articles 344(1) and 351]',
    subjects: [
      'Languages',
      'official languages',
      'Assamese',
      'Bengali',
      'Hindi',
      'Sanskrit',
      'Urdu',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '325–326',
    textStatus: 'verified',
  },
  {
    id: 'ninth',
    number: 9,
    name: 'Ninth Schedule',
    title: 'Validation of certain Acts and Regulations',
    description: 'Acts and Regulations placed in the Ninth Schedule by constitutional amendment.',
    articleReference: '(Article 31B)',
    subjects: ['Acts', 'Regulations', 'Ninth Schedule', 'validation', 'laws', 'land reforms'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '327–344',
    textStatus: 'verified',
  },
  {
    id: 'tenth',
    number: 10,
    name: 'Tenth Schedule',
    title: 'Provisions as to disqualification on ground of defection',
    description:
      'Disqualification on the ground of defection for members of Parliament and State Legislatures.',
    articleReference: '[Articles 102(2) and 191(2)]',
    subjects: [
      'defection',
      'anti-defection',
      'disqualification',
      'political party',
      'Speaker',
      'members',
    ],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '345–348',
    textStatus: 'verified',
  },
  {
    id: 'eleventh',
    number: 11,
    name: 'Eleventh Schedule',
    title: 'Powers, authority and responsibilities of Panchayats',
    description: 'Powers, authority and responsibilities of Panchayats.',
    articleReference: '(Article 243G)',
    subjects: ['Panchayats', 'local government', 'villages', 'rural', 'powers'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '349',
    textStatus: 'verified',
  },
  {
    id: 'twelfth',
    number: 12,
    name: 'Twelfth Schedule',
    title: 'Powers, authority and responsibilities of Municipalities, etc.',
    description: 'Powers, authority and responsibilities of Municipalities.',
    articleReference: '(Article 243W)',
    subjects: ['Municipalities', 'urban local bodies', 'cities', 'towns', 'powers'],
    sourceId: 'legislative-department-2026-05-01',
    printedPages: '350',
    textStatus: 'verified',
  },
];

export function getScheduleById(scheduleId: string | undefined) {
  return constitutionSchedules.find((schedule) => schedule.id === scheduleId);
}

export function getSchedulePosition(scheduleId: string) {
  const index = constitutionSchedules.findIndex((schedule) => schedule.id === scheduleId);
  const safeIndex = index < 0 ? 0 : index;
  return {
    index: safeIndex,
    total: constitutionSchedules.length,
    previous: safeIndex > 0 ? constitutionSchedules[safeIndex - 1] : undefined,
    next:
      index >= 0 && safeIndex < constitutionSchedules.length - 1
        ? constitutionSchedules[safeIndex + 1]
        : undefined,
  };
}
