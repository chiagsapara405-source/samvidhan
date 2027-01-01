import type { AmendmentVerification, ConstitutionalAmendment } from '@/types/constitution';

/**
 * Records for the First to the 106th Constitution Amendment Acts.
 *
 * Titles follow the official Act titles listed by the Legislative Department.
 * Assent dates follow the official Act text or Gazette copy where verified.
 * Commencement dates come from the Act or an official notification where
 * verified; `commencementNote` explains any limit. Dates taken only from the
 * public record are flagged `assentDateUnverified` or
 * `commencementDateUnverified` and are not shown as confirmed.
 *
 * Coverage cutoff: the Legislative Department's sixth pocket-size
 * English-Hindi diglot edition, as on 1 May 2026. Amendments after the 106th
 * Amendment Act fall outside this directory.
 */
const OFFICIAL_SOURCE_URL = 'https://www.legislative.gov.in/constitution-amendment-act-1-to-106/';

type AmendmentSeed = Omit<ConstitutionalAmendment, 'verification'> & {
  verification?: AmendmentVerification;
};

/**
 * Derive the evidence level when a record does not set it explicitly.
 * Unverified dates count against the record, so a record with only public-record
 * dates is `unverified`, and a record with a mix of verified and unverified
 * dates is `partial`.
 */
function assessVerification(amendment: AmendmentSeed): AmendmentVerification {
  if (amendment.verification) return amendment.verification;
  const dateStatuses: boolean[] = [];
  if (amendment.assentDate) dateStatuses.push(amendment.assentDateUnverified !== true);
  if (amendment.commencementDate) {
    dateStatuses.push(amendment.commencementDateUnverified !== true);
  }
  if (amendment.commencementStages?.length) dateStatuses.push(true);
  if (dateStatuses.length === 0) return 'unverified';
  if (dateStatuses.every(Boolean)) return 'verified';
  if (dateStatuses.some(Boolean)) return 'partial';
  return 'unverified';
}

export const amendmentCoverage = {
  first: 1,
  last: 106,
  edition:
    'Legislative Department, sixth pocket-size English-Hindi diglot edition, as on 1 May 2026',
  note: 'Covers the First to the 106th Amendment Acts. The 107th Amendment Act, 2026 falls outside the 1 May 2026 coverage cutoff and is not included.',
};

const amendmentRecords: AmendmentSeed[] = [
  {
    id: 'amendment-106',
    number: 106,
    title: 'The Constitution (One Hundred and Sixth Amendment) Act, 2023',
    year: 2023,
    summary:
      'Reserves one-third of seats for women in the Lok Sabha, State Legislative Assemblies and the Delhi Legislative Assembly.',
    details:
      'The Act amended Article 239AA and inserted Articles 330A, 332A and 334A. It reserves one-third of seats for women in the Lok Sabha, State Legislative Assemblies and the Delhi Legislative Assembly, including seats reserved for Scheduled Castes and Scheduled Tribes. Article 334A provides that the reservation will take effect after the first delimitation exercise held after the Act comes into force and will last for fifteen years.',
    keyChanges: [
      'Inserted Article 330A for reservation of women in the Lok Sabha.',
      'Inserted Article 332A for reservation of women in State Legislative Assemblies and amended Article 239AA for Delhi.',
      'Inserted Article 334A on the commencement and duration of the reservation.',
    ],
    affectedProvisions: ['Articles 239AA, 330A, 332A, 334A'],
    assentDate: '2023-09-28',
    commencementDate: '2026-04-16',
    commencementDateUnverified: true,
    commencementNote:
      'Public reporting gives 16 April 2026 as the commencement date. The commencement notification was not retrieved or verified for this edition.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-105',
    number: 105,
    title: 'The Constitution (One Hundred and Fifth Amendment) Act, 2021',
    year: 2021,
    summary: 'Restored the power of State Governments to identify Other Backward Classes.',
    details:
      'It amended Articles 338B, 342A and 366. After the Supreme Court judgment of 11 May 2021, the amendment restored the power of State Governments to identify socially and educationally backward classes for the purposes of Article 342A and Article 338B.',
    keyChanges: [
      'Amended Article 342A to recognise State lists of socially and educationally backward classes.',
      'Amended Articles 338B and 366.',
    ],
    affectedProvisions: ['Articles 338B, 342A, 366'],
    assentDate: '2021-08-18',
    commencementDate: '2021-09-15',
    commencementNote:
      'Brought into force on 15 September 2021 by notification No. S.O. 4063(E), dated 15 September 2021, as recorded in the Gazette copy of the Act.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-104',
    number: 104,
    title: 'The Constitution (One Hundred and Fourth Amendment) Act, 2019',
    year: 2019,
    summary:
      'Extended Scheduled Caste and Scheduled Tribe reservation to 2030 and ended Anglo-Indian nominated seats.',
    details:
      'It amended Article 334 to extend reservation of seats for Scheduled Castes and Scheduled Tribes in the Lok Sabha and State Legislative Assemblies for another ten years, up to 2030. It did not extend the nomination of Anglo-Indians, and that provision ceased to have effect after 25 January 2020.',
    keyChanges: [
      'Extended reservation of seats for Scheduled Castes and Scheduled Tribes up to 2030.',
      'Ended the nomination of Anglo-Indians to the Lok Sabha and State Legislative Assemblies.',
    ],
    affectedProvisions: ['Article 334'],
    assentDate: '2020-01-21',
    commencementDate: '2020-01-25',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-103',
    number: 103,
    title: 'The Constitution (One Hundred and Third Amendment) Act, 2019',
    year: 2019,
    summary: 'Provided 10 per cent reservation for Economically Weaker Sections.',
    details:
      'It amended Articles 15 and 16 and inserted clause (6) in each. It allowed the State to make special provisions for the advancement of economically weaker sections, including reservation of up to 10 per cent of posts and seats in educational institutions.',
    keyChanges: [
      'Inserted Article 15(6) for reservation of up to 10 per cent for Economically Weaker Sections in education.',
      'Inserted Article 16(6) for reservation in public employment.',
    ],
    affectedProvisions: ['Articles 15, 16'],
    assentDate: '2019-01-12',
    commencementDate: '2019-01-14',
    commencementNote:
      'Brought into force on 14 January 2019 by notification No. S.O. 292(E), dated 14 January 2019, as recorded in the Gazette copy of the Act.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-102',
    number: 102,
    title: 'The Constitution (One Hundred and Second Amendment) Act, 2018',
    year: 2018,
    summary: 'Gave constitutional status to the National Commission for Backward Classes.',
    details:
      'It inserted Articles 338B and 342A and clause (26C) of Article 366, and amended Articles 338 and 366. It established the National Commission for Backward Classes and set out its powers and the President’s power to specify socially and educationally backward classes.',
    keyChanges: [
      'Inserted Article 338B on the National Commission for Backward Classes.',
      'Inserted Article 342A on the specification of socially and educationally backward classes.',
      'Amended Articles 338 and 366.',
    ],
    affectedProvisions: ['Articles 338, 338B, 342A, 366'],
    assentDate: '2018-08-11',
    commencementDate: '2018-08-15',
    commencementNote:
      'Brought into force on 15 August 2018 by notification No. S.O. 3989(E), dated 14 August 2018, as recorded in the Gazette copy of the Act.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-101',
    number: 101,
    title: 'The Constitution (One Hundred and First Amendment) Act, 2016',
    year: 2016,
    summary: 'Introduced the Goods and Services Tax (GST) and created the GST Council.',
    details:
      'The amendment inserted Articles 246A, 269A and 279A, omitted Article 268A, and amended many articles including 248, 249, 250, 268, 269, 270, 271, 286, 366 and 368, the Sixth Schedule and the Seventh Schedule. It gave Parliament and the States concurrent power to make laws on GST and created the GST Council. It amended Article 368 to require ratification by State Legislatures for future GST-related changes.',
    keyChanges: [
      'Inserted Articles 246A, 269A and 279A on GST and the GST Council.',
      'Omitted Article 268A and amended the taxation provisions and the Seventh Schedule.',
      'Amended Article 368 to require State ratification for changes to GST provisions.',
    ],
    affectedProvisions: ['Articles 246A, 269A, 279A, 368', 'Sixth and Seventh Schedules'],
    verification: 'partial',
    assentDate: '2016-09-08',
    commencementDate: '2016-09-12',
    commencementStages: [
      { date: '2016-09-12', provisions: 'Section 12' },
      { date: '2016-09-16', provisions: 'Sections 1–11 and 13–20' },
    ],
    commencementNote:
      'The Gazette copy of the Act records notification No. S.O. 2915(E) bringing section 12 into force on 12 September 2016, and notification No. S.O. 2986(E) bringing sections 1–11 and 13–20 into force on 16 September 2016. The GST roll-out from 1 July 2017 is widely reported, but that commencement notification was not retrieved for this edition.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-100',
    number: 100,
    title: 'The Constitution (One Hundredth Amendment) Act, 2015',
    year: 2015,
    summary:
      'Gave effect to the Land Boundary Agreement with Bangladesh and changed the First Schedule.',
    details:
      'It amended the First Schedule to give effect to the exchange of certain enclave territories with Bangladesh under the Land Boundary Agreement.',
    keyChanges: [
      'Amended the First Schedule to implement the India-Bangladesh Land Boundary Agreement.',
    ],
    affectedProvisions: ['First Schedule'],
    assentDate: '2015-05-28',
    commencementDate: '2015-05-28',
    commencementNote:
      'The Act has no separate commencement clause, so it came into force on the date of assent, 28 May 2015. Section 2(b) sets 31 July 2015 as the appointed day for the exchange of territories; that date is not the commencement of the Act.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-99',
    number: 99,
    title: 'The Constitution (Ninety-ninth Amendment) Act, 2014',
    year: 2014,
    summary:
      'Created the National Judicial Appointments Commission, which the Supreme Court later struck down.',
    details:
      'It inserted Articles 124A, 124B and 124C and amended Articles 127, 128, 217, 222, 224A and 231. The amendment replaced the collegium system for appointing judges with the National Judicial Appointments Commission. The Supreme Court struck down the amendment and the related Act on 16 October 2015.',
    keyChanges: [
      'Inserted Articles 124A, 124B and 124C on the National Judicial Appointments Commission.',
      'Amended provisions on the appointment and transfer of judges.',
    ],
    affectedProvisions: ['Articles 124A, 124B, 124C, 127, 128, 217, 222, 224A, 231'],
    assentDate: '2014-12-31',
    commencementDate: '2015-04-13',
    commencementDateUnverified: true,
    commencementNote:
      'The public record gives 13 April 2015 as the commencement date; the commencement notification was not verified for this edition. The Supreme Court struck it down on 16 October 2015.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-98',
    number: 98,
    title: 'The Constitution (Ninety-eighth Amendment) Act, 2012',
    year: 2012,
    summary: 'Made special provision for the Hyderabad-Karnataka region of Karnataka.',
    details:
      'It inserted Article 371J to empower the Governor of Karnataka to take steps for the development of the Hyderabad-Karnataka region and for reservation in education and public employment in that region.',
    keyChanges: ['Inserted Article 371J for the Hyderabad-Karnataka region.'],
    affectedProvisions: ['Article 371J (inserted)'],
    assentDate: '2013-01-01',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-97',
    number: 97,
    title: 'The Constitution (Ninety-seventh Amendment) Act, 2011',
    year: 2011,
    summary: 'Gave constitutional recognition to co-operative societies.',
    details:
      'It amended Article 19, inserted Article 43B and inserted Part IXB on co-operative societies. It encouraged the democratic functioning and professional management of co-operatives. Part IXB was later held partly unconstitutional for want of ratification by States.',
    keyChanges: [
      'Added “or co-operative societies” to Article 19(1)(c).',
      'Inserted Article 43B on promotion of co-operative societies.',
      'Inserted Part IXB on co-operative societies.',
    ],
    affectedProvisions: ['Articles 19, 43B', 'Part IXB'],
    assentDate: '2012-01-12',
    assentDateUnverified: true,
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-96',
    number: 96,
    title: 'The Constitution (Ninety-sixth Amendment) Act, 2011',
    year: 2011,
    summary: 'Replaced “Oriya” with “Odia” in the Eighth Schedule.',
    details: 'It amended the Eighth Schedule to substitute the name “Odia” for “Oriya”.',
    keyChanges: ['Changed the language name in the Eighth Schedule from “Oriya” to “Odia”.'],
    affectedProvisions: ['Eighth Schedule'],
    assentDate: '2011-09-23',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-95',
    number: 95,
    title: 'The Constitution (Ninety-fifth Amendment) Act, 2009',
    year: 2009,
    summary:
      'Extended reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians to 2020.',
    details:
      'It amended Article 334 to extend reservation of seats in the Lok Sabha and State Legislative Assemblies and Anglo-Indian nomination for another ten years, up to 2020.',
    keyChanges: ['Extended reservation of seats and Anglo-Indian nomination up to 2020.'],
    affectedProvisions: ['Article 334'],
    assentDate: '2010-01-18',
    commencementDate: '2010-01-25',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-94',
    number: 94,
    title: 'The Constitution (Ninety-fourth Amendment) Act, 2006',
    year: 2006,
    summary:
      'Provided for a Minister of Tribal Welfare in Chhattisgarh, Jharkhand, Madhya Pradesh and Odisha.',
    details:
      'It amended Article 164 to provide that the Councils of Ministers in the newly created States of Chhattisgarh and Jharkhand, and in Madhya Pradesh and Odisha, must include a Minister in charge of tribal welfare.',
    keyChanges: ['Amended Article 164 to require a tribal welfare Minister in the named States.'],
    affectedProvisions: ['Article 164'],
    assentDate: '2006-06-12',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-93',
    number: 93,
    title: 'The Constitution (Ninety-third Amendment) Act, 2005',
    year: 2005,
    summary: 'Allowed reservation for Other Backward Classes in private educational institutions.',
    details:
      'It amended Article 15 to add clause (5), which allows the State to make special provisions for the advancement of socially and educationally backward classes, Scheduled Castes and Scheduled Tribes in admission to educational institutions, including private institutions.',
    keyChanges: [
      'Inserted Article 15(5) to permit reservation in educational institutions, including private institutions.',
    ],
    affectedProvisions: ['Article 15'],
    assentDate: '2006-01-20',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-92',
    number: 92,
    title: 'The Constitution (Ninety-second Amendment) Act, 2003',
    year: 2003,
    summary: 'Added Bodo, Dogri, Santhali and Maithili to the Eighth Schedule.',
    details:
      'It amended the Eighth Schedule to include Bodo, Dogri, Santhali (Santali) and Maithili as languages of India.',
    keyChanges: ['Added Bodo, Dogri, Santhali and Maithili to the Eighth Schedule.'],
    affectedProvisions: ['Eighth Schedule'],
    assentDate: '2004-01-07',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-91',
    number: 91,
    title: 'The Constitution (Ninety-first Amendment) Act, 2003',
    year: 2003,
    summary:
      'Limited the size of the Council of Ministers and strengthened the anti-defection law.',
    details:
      'It amended Articles 75 and 164, inserted Article 361B and changed the Tenth Schedule. It limited the Council of Ministers at the Union and in a State to 15 per cent of the strength of the House, with a minimum fixed by the Act. It also changed the Tenth Schedule on defection.',
    keyChanges: [
      'Limited the size of the Union and State Councils of Ministers to 15 per cent of the House.',
      'Inserted Article 361B on disqualification of a member disqualified under the Tenth Schedule.',
      'Amended the Tenth Schedule.',
    ],
    affectedProvisions: ['Articles 75, 164, 361B', 'Tenth Schedule'],
    assentDate: '2004-01-01',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-90',
    number: 90,
    title: 'The Constitution (Ninetieth Amendment) Act, 2003',
    year: 2003,
    summary:
      'Provided reservation of Scheduled Tribe seats in the Bodoland Territorial Area of Assam.',
    details:
      'It amended Article 332 to provide reservation of seats for Scheduled Tribes in the Bodoland Territorial Area of the Assam Legislative Assembly.',
    keyChanges: [
      'Amended Article 332 for Scheduled Tribe reservation in the Bodoland Territorial Area.',
    ],
    affectedProvisions: ['Article 332'],
    assentDate: '2003-09-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-89',
    number: 89,
    title: 'The Constitution (Eighty-ninth Amendment) Act, 2003',
    year: 2003,
    summary:
      'Split the National Commission for Scheduled Castes and Scheduled Tribes into two separate Commissions.',
    details:
      'It amended Article 338 and inserted Article 338A. It created separate National Commissions for the Scheduled Castes and the Scheduled Tribes.',
    keyChanges: [
      'Bifurcated the joint Commission into separate Commissions for Scheduled Castes and Scheduled Tribes.',
      'Inserted Article 338A for the National Commission for Scheduled Tribes.',
    ],
    affectedProvisions: ['Articles 338, 338A'],
    assentDate: '2003-09-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-88',
    number: 88,
    title: 'The Constitution (Eighty-eighth Amendment) Act, 2003',
    year: 2003,
    summary: 'Gave constitutional authority for the levy and collection of service tax.',
    details:
      'It amended Article 270, inserted Article 268A and changed the Seventh Schedule. It provided for the levy and collection of service tax by the Union and its share with the States.',
    keyChanges: [
      'Inserted Article 268A on service tax.',
      'Amended Article 270 and the Seventh Schedule.',
    ],
    affectedProvisions: ['Articles 268A, 270', 'Seventh Schedule'],
    assentDate: '2004-01-15',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-87',
    number: 87,
    title: 'The Constitution (Eighty-seventh Amendment) Act, 2003',
    year: 2003,
    summary: 'Used 2001 census figures for the allocation of Lok Sabha and State Assembly seats.',
    details:
      'It amended Articles 81, 82, 170 and 330 to replace the 1971 census figures with the 2001 census figures for the readjustment of seats after the 2001 census.',
    keyChanges: ['Updated the census reference year for seat allocation to 2001.'],
    affectedProvisions: ['Articles 81, 82, 170, 330'],
    assentDate: '2003-06-22',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-86',
    number: 86,
    title: 'The Constitution (Eighty-sixth Amendment) Act, 2002',
    year: 2002,
    summary:
      'Made the right to education a Fundamental Right for children aged six to fourteen years.',
    details:
      'It inserted Article 21A, amended Article 45 and added Article 51A(k). Article 21A gives every child aged six to fourteen years the right to free and compulsory education. The amendment was brought into force by notification in 2010.',
    keyChanges: [
      'Inserted Article 21A on the right to education for children aged six to fourteen years.',
      'Changed Article 45 on early childhood care and education.',
      'Added a Fundamental Duty on parents and guardians to provide education to children.',
    ],
    affectedProvisions: ['Article 21A', 'Articles 45, 51A'],
    assentDate: '2002-12-12',
    commencementNote:
      'The Act left the commencement date to a notification by the Central Government. The provisions are commonly recorded as brought into force on 1 April 2010; the notification was not verified for this edition.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-85',
    number: 85,
    title: 'The Constitution (Eighty-fifth Amendment) Act, 2001',
    year: 2001,
    summary:
      'Protected consequential seniority for Scheduled Castes and Scheduled Tribes in promotion.',
    details:
      'It amended Article 16 to provide that consequential seniority acquired by a Scheduled Caste or Scheduled Tribe employee on promotion would not be denied. The Act was deemed to have come into force on 17 June 1995.',
    keyChanges: ['Amended Article 16 to protect consequential seniority in promotion.'],
    affectedProvisions: ['Article 16'],
    assentDate: '2002-01-04',
    commencementDate: '1995-06-17',
    commencementNote:
      'The Act was deemed to have come into force on 17 June 1995, the date of the Seventy-seventh Amendment.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-84',
    number: 84,
    title: 'The Constitution (Eighty-fourth Amendment) Act, 2001',
    year: 2001,
    summary:
      'Continued the use of 1971 census figures for allocating Lok Sabha seats until the next census.',
    details:
      'It amended Articles 55, 81, 82, 170, 330 and 332. It kept the 1971 population figures for the allocation of seats in the Lok Sabha and State Legislative Assemblies, without affecting the total number of seats.',
    keyChanges: [
      'Extended the use of 1971 census figures for seat allocation.',
      'Amended Articles 55, 81, 82, 170, 330 and 332.',
    ],
    affectedProvisions: ['Articles 55, 81, 82, 170, 330, 332'],
    assentDate: '2002-02-21',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-83',
    number: 83,
    title: 'The Constitution (Eighty-third Amendment) Act, 2000',
    year: 2000,
    summary: 'Exempted Arunachal Pradesh from reservation of Scheduled Caste seats in Panchayats.',
    details:
      'It amended Article 243M to exempt Arunachal Pradesh from the requirement of reserving seats for Scheduled Castes in Panchayati Raj institutions.',
    keyChanges: ['Exempted Arunachal Pradesh from Scheduled Caste reservation in Panchayats.'],
    affectedProvisions: ['Article 243M'],
    assentDate: '2000-09-08',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-82',
    number: 82,
    title: 'The Constitution (Eighty-second Amendment) Act, 2000',
    year: 2000,
    summary:
      'Allowed relaxation of qualifying marks for Scheduled Castes and Scheduled Tribes in promotion.',
    details:
      'It amended Article 335 to allow the State to relax qualifying marks or lower the standard of evaluation for promotion of Scheduled Castes and Scheduled Tribes candidates.',
    keyChanges: [
      'Amended Article 335 to permit relaxation of qualifying marks and standards in promotion.',
    ],
    affectedProvisions: ['Article 335'],
    assentDate: '2000-09-08',
    assentDateUnverified: true,
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-81',
    number: 81,
    title: 'The Constitution (Eighty-first Amendment) Act, 2000',
    year: 2000,
    summary:
      'Protected reservation for Scheduled Castes and Scheduled Tribes in filling backlog vacancies.',
    details:
      'It amended Article 16 to allow the State to make provisions for reserving backlog vacancies in public services for Scheduled Castes and Scheduled Tribes.',
    keyChanges: ['Amended Article 16 to protect reservation of backlog vacancies.'],
    affectedProvisions: ['Article 16'],
    assentDate: '2000-06-09',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-80',
    number: 80,
    title: 'The Constitution (Eightieth Amendment) Act, 2000',
    year: 2000,
    summary: 'Simplified the sharing of central taxes between the Union and the States.',
    details:
      'It amended Articles 269 and 270 and omitted Article 272. It gave effect to the Tenth Finance Commission recommendation to pool and share all central taxes between the Union and the States.',
    keyChanges: [
      'Amended Articles 269 and 270 on distribution of taxes.',
      'Omitted Article 272 on Union duties on income other than agricultural income.',
    ],
    affectedProvisions: ['Articles 269, 270, 272'],
    assentDate: '2000-06-09',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-79',
    number: 79,
    title: 'The Constitution (Seventy-ninth Amendment) Act, 1999',
    year: 1999,
    summary:
      'Extended reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians to 2010.',
    details:
      'It amended Article 334 to extend reservation of seats in the Lok Sabha and State Legislative Assemblies for another ten years, up to 2010.',
    keyChanges: ['Extended reservation of seats and Anglo-Indian nomination up to 2010.'],
    affectedProvisions: ['Article 334'],
    assentDate: '2000-01-21',
    commencementDate: '2000-01-25',
    commencementNote: 'The Act itself provides that it comes into force on 25 January 2000.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-78',
    number: 78,
    title: 'The Constitution (Seventy-eighth Amendment) Act, 1995',
    year: 1995,
    summary: 'Added land-reform laws to the Ninth Schedule.',
    details:
      'It amended the Ninth Schedule to include land-reform Acts and amendments from several States.',
    keyChanges: ['Added land-reform laws and amendments to the Ninth Schedule.'],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1995-08-30',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-77',
    number: 77,
    title: 'The Constitution (Seventy-seventh Amendment) Act, 1995',
    year: 1995,
    summary:
      'Protected reservation in promotions for Scheduled Castes and Scheduled Tribes employees.',
    details:
      'It amended Article 16 to add a provision that nothing in Article 16(4) would prevent the State from making a law for reservation in promotion for Scheduled Castes and Scheduled Tribes employees.',
    keyChanges: [
      'Amended Article 16 to protect reservation in promotions for Scheduled Castes and Scheduled Tribes.',
    ],
    affectedProvisions: ['Article 16'],
    assentDate: '1995-06-17',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-76',
    number: 76,
    title: 'The Constitution (Seventy-sixth Amendment) Act, 1994',
    year: 1994,
    summary: 'Protected the Tamil Nadu reservation law by placing it in the Ninth Schedule.',
    details:
      'It amended the Ninth Schedule to include the Tamil Nadu Act providing for 69 per cent reservation in educational institutions and public services.',
    keyChanges: ['Added the Tamil Nadu reservation Act of 1994 to the Ninth Schedule.'],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1994-08-31',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-75',
    number: 75,
    title: 'The Constitution (Seventy-fifth Amendment) Act, 1993',
    year: 1993,
    summary: 'Allowed State Legislatures to provide for Rent Control Tribunals.',
    details:
      'It amended Article 323B to include rent control and tenancy matters in the list of subjects for which a State Legislature may establish tribunals.',
    keyChanges: ['Amended Article 323B to cover rent control tribunals.'],
    affectedProvisions: ['Article 323B'],
    assentDate: '1994-02-05',
    commencementDate: '1994-05-15',
    commencementNote:
      'Brought into force on 15 May 1994 by notification No. S.O. 372(E), dated 13 May 1994, as recorded in the Gazette copy of the Act.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-74',
    number: 74,
    title: 'The Constitution (Seventy-fourth Amendment) Act, 1992',
    year: 1992,
    summary:
      'Gave constitutional status to urban local bodies such as Municipalities and Municipal Corporations.',
    details:
      'It inserted Part IXA and the Twelfth Schedule and amended Article 280. It required three types of urban local bodies, regular elections, reservation of seats and a State Finance Commission for urban local bodies.',
    keyChanges: [
      'Inserted Part IXA on Municipalities and the Twelfth Schedule.',
      'Required regular municipal elections and reservation of seats.',
      'Amended Article 280 on the Finance Commission.',
    ],
    affectedProvisions: ['Part IXA', 'Twelfth Schedule', 'Article 280'],
    assentDate: '1993-04-20',
    assentDateUnverified: true,
    commencementDate: '1993-06-01',
    commencementDateUnverified: true,
    commencementNote:
      'The public record gives 1 June 1993 as the commencement date. The commencement notification was not verified for this edition.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-73',
    number: 73,
    title: 'The Constitution (Seventy-third Amendment) Act, 1992',
    year: 1992,
    summary: 'Gave constitutional status to Panchayati Raj institutions.',
    details:
      'It inserted Part IX and the Eleventh Schedule. It required States to establish a three-tier Panchayat system, hold regular elections, reserve seats for Scheduled Castes, Scheduled Tribes and women, and constitute a State Finance Commission.',
    keyChanges: [
      'Inserted Part IX on the Panchayats and the Eleventh Schedule listing their subjects.',
      'Required regular Panchayat elections and reservation of seats for Scheduled Castes, Scheduled Tribes and women.',
      'Provided for a State Finance Commission and District Planning Committees.',
    ],
    affectedProvisions: ['Part IX', 'Eleventh Schedule'],
    assentDate: '1993-04-20',
    commencementDate: '1993-04-24',
    commencementDateUnverified: true,
    commencementNote:
      'The public record gives 24 April 1993 as the commencement date. The commencement notification was not verified for this edition.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-72',
    number: 72,
    title: 'The Constitution (Seventy-second Amendment) Act, 1992',
    year: 1992,
    summary: 'Provided reservation of Scheduled Tribe seats in the Tripura Legislative Assembly.',
    details:
      'It amended Article 332 to provide reservation of seats for Scheduled Tribes in the Tripura Legislative Assembly.',
    keyChanges: ['Provided Scheduled Tribe reservation in the Tripura Legislative Assembly.'],
    affectedProvisions: ['Article 332'],
    assentDate: '1992-12-04',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-71',
    number: 71,
    title: 'The Constitution (Seventy-first Amendment) Act, 1992',
    year: 1992,
    summary: 'Added Konkani, Manipuri and Nepali to the Eighth Schedule.',
    details:
      'It amended the Eighth Schedule to include Konkani, Manipuri and Nepali as languages of India.',
    keyChanges: ['Added Konkani, Manipuri and Nepali to the Eighth Schedule.'],
    affectedProvisions: ['Eighth Schedule'],
    assentDate: '1992-08-31',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-70',
    number: 70,
    title: 'The Constitution (Seventieth Amendment) Act, 1992',
    year: 1992,
    summary:
      'Included Delhi and Pondicherry in the electoral college for the election of the President.',
    details:
      'It amended Articles 54 and 239AA. It allowed elected members of the Legislative Assemblies of Delhi and Pondicherry to take part in the election of the President.',
    keyChanges: [
      'Amended Article 54 on the electoral college for the Presidential election.',
      'Amended Article 239AA in relation to Delhi.',
    ],
    affectedProvisions: ['Articles 54, 239AA'],
    assentDate: '1992-08-12',
    commencementDate: '1991-12-21',
    commencementNote:
      'Section 3 was deemed to have come into force on 21 December 1991. The official listing records that the commencement of section 2 has not yet been notified.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-69',
    number: 69,
    title: 'The Constitution (Sixty-ninth Amendment) Act, 1991',
    year: 1991,
    summary:
      'Created a Legislative Assembly and Council of Ministers for Delhi while keeping it a Union territory.',
    details:
      'It inserted Articles 239AA and 239AB. It provided for a Legislative Assembly and Council of Ministers for the National Capital Territory of Delhi and for the suspension of the Assembly in certain situations.',
    keyChanges: [
      'Inserted Article 239AA on the Legislative Assembly and Council of Ministers for Delhi.',
      'Inserted Article 239AB on the suspension of the Assembly.',
    ],
    affectedProvisions: ['Articles 239AA, 239AB'],
    assentDate: '1991-12-21',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-68',
    number: 68,
    title: 'The Constitution (Sixty-eighth Amendment) Act, 1991',
    year: 1991,
    summary: 'Allowed President’s rule in Punjab to continue for up to five years.',
    details:
      'It amended Article 356 to extend the maximum period of President’s rule in Punjab to five years.',
    keyChanges: ['Permitted President’s rule in Punjab for up to five years.'],
    affectedProvisions: ['Article 356'],
    assentDate: '1991-03-12',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-67',
    number: 67,
    title: 'The Constitution (Sixty-seventh Amendment) Act, 1990',
    year: 1990,
    summary: 'Allowed President’s rule in Punjab to continue for up to four years.',
    details:
      'It amended Article 356 to extend the maximum period of President’s rule in Punjab to four years.',
    keyChanges: ['Permitted President’s rule in Punjab for up to four years.'],
    affectedProvisions: ['Article 356'],
    assentDate: '1990-10-04',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-66',
    number: 66,
    title: 'The Constitution (Sixty-sixth Amendment) Act, 1990',
    year: 1990,
    summary: 'Extended Ninth Schedule protection to more State land-reform laws in 1990.',
    details:
      'It further amended the Ninth Schedule by adding more State land-reform Acts and amendments. This continued the practice of placing land-reform legislation in the Ninth Schedule.',
    keyChanges: ['Added more State land-reform Acts and amendments to the Ninth Schedule.'],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1990-06-07',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-65',
    number: 65,
    title: 'The Constitution (Sixty-fifth Amendment) Act, 1990',
    year: 1990,
    summary:
      'Gave statutory status and powers to the National Commission for Scheduled Castes and Scheduled Tribes.',
    details:
      'It amended Article 338 to provide for the National Commission for Scheduled Castes and Scheduled Tribes, its composition and its powers.',
    keyChanges: [
      'Amended Article 338 to establish and empower the National Commission for Scheduled Castes and Scheduled Tribes.',
    ],
    affectedProvisions: ['Article 338'],
    assentDate: '1990-06-07',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-64',
    number: 64,
    title: 'The Constitution (Sixty-fourth Amendment) Act, 1990',
    year: 1990,
    summary: 'Allowed President’s rule in Punjab to continue for up to three years and six months.',
    details:
      'It amended Article 356 to extend the period of President’s rule in Punjab to three years and six months.',
    keyChanges: ['Permitted President’s rule in Punjab for up to three years and six months.'],
    affectedProvisions: ['Article 356'],
    assentDate: '1990-04-16',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-63',
    number: 63,
    title: 'The Constitution (Sixty-third Amendment) Act, 1989',
    year: 1989,
    summary:
      'Repealed the special emergency power for Punjab and restored the normal period of President’s rule in Punjab.',
    details:
      'It amended Article 356 and omitted Article 359A. It removed the special emergency power for Punjab that had been inserted by the Fifty-ninth Amendment and allowed President’s rule in Punjab only up to the normal period.',
    keyChanges: [
      'Omitted Article 359A.',
      'Restored the normal period for President’s rule in Punjab.',
    ],
    affectedProvisions: ['Article 356', 'Article 359A'],
    assentDate: '1990-01-06',
    commencementDate: '1990-01-06',
    commencementNote: 'The Act came into force with immediate effect.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-62',
    number: 62,
    title: 'The Constitution (Sixty-second Amendment) Act, 1989',
    year: 1989,
    summary:
      'Extended reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians to 2000.',
    details:
      'It amended Article 334 to extend reservation of seats in the Lok Sabha and State Legislative Assemblies for another ten years, up to 2000.',
    keyChanges: ['Extended reservation of seats and Anglo-Indian nomination up to 2000.'],
    affectedProvisions: ['Article 334'],
    assentDate: '1990-01-25',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-61',
    number: 61,
    title: 'The Constitution (Sixty-first Amendment) Act, 1988',
    year: 1988,
    summary: 'Reduced the voting age from 21 to 18.',
    details:
      'It amended Article 326 to lower the minimum age for registration as a voter in Lok Sabha and State Legislative Assembly elections from 21 to 18 years.',
    keyChanges: ['Lowered the voting age to 18.'],
    affectedProvisions: ['Article 326'],
    assentDate: '1989-03-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-60',
    number: 60,
    title: 'The Constitution (Sixtieth Amendment) Act, 1988',
    year: 1988,
    summary: 'Raised the ceiling on professional tax from ₹250 to ₹2,500 per year.',
    details:
      'It amended Article 276 to raise the maximum amount of tax on professions, trades, callings and employments that a State or local authority may levy.',
    keyChanges: ['Raised the professional tax ceiling under Article 276 to ₹2,500 per year.'],
    affectedProvisions: ['Article 276'],
    assentDate: '1988-12-20',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-59',
    number: 59,
    title: 'The Constitution (Fifty-ninth Amendment) Act, 1988',
    year: 1988,
    summary:
      'Extended President’s rule in Punjab to three years and allowed emergency powers for Punjab.',
    details:
      'It amended Article 356, and inserted Article 359A to allow the application of emergency provisions to Punjab or parts of it. The amendment was later repealed in part by the Sixty-third Amendment.',
    keyChanges: [
      'Allowed President’s rule in Punjab for up to three years.',
      'Inserted Article 359A on emergency powers for Punjab.',
    ],
    affectedProvisions: ['Articles 356, 359A'],
    assentDate: '1988-03-30',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-58',
    number: 58,
    title: 'The Constitution (Fifty-eighth Amendment) Act, 1987',
    year: 1987,
    summary:
      'Provided for an authentic Hindi translation of the Constitution and future amendments.',
    details:
      'It inserted Article 394A and amended Part XXII. It made the President responsible for causing an authentic Hindi translation of the Constitution and of future amendments to be published.',
    keyChanges: [
      'Inserted Article 394A on an authentic Hindi translation of the Constitution.',
      'Amended Part XXII.',
    ],
    affectedProvisions: ['Article 394A', 'Part XXII'],
    assentDate: '1987-12-09',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-57',
    number: 57,
    title: 'The Constitution (Fifty-seventh Amendment) Act, 1987',
    year: 1987,
    summary:
      'Provided for reservation of Scheduled Tribe seats in the State Legislative Assemblies of Nagaland, Meghalaya, Mizoram and Arunachal Pradesh.',
    details:
      'It amended Article 332 to provide reservation of seats for Scheduled Tribes in the mentioned State Legislative Assemblies.',
    keyChanges: ['Provided Scheduled Tribe reservation in four North-Eastern State Assemblies.'],
    affectedProvisions: ['Article 332'],
    assentDate: '1987-09-15',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-56',
    number: 56,
    title: 'The Constitution (Fifty-sixth Amendment) Act, 1987',
    year: 1987,
    summary: 'Made special provision for the State of Goa.',
    details:
      'It inserted Article 371I, which enabled the formation of the State of Goa and made transitional provision for its Legislative Assembly.',
    keyChanges: ['Inserted Article 371I for the State of Goa.'],
    affectedProvisions: ['Article 371I (inserted)'],
    assentDate: '1987-05-23',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-55',
    number: 55,
    title: 'The Constitution (Fifty-fifth Amendment) Act, 1986',
    year: 1986,
    summary: 'Gave special powers to the Governor of Arunachal Pradesh.',
    details:
      'It inserted Article 371H. It gave the Governor special responsibility for the maintenance of law and order in Arunachal Pradesh and special powers in that regard.',
    keyChanges: ['Inserted Article 371H for Arunachal Pradesh.'],
    affectedProvisions: ['Article 371H (inserted)'],
    assentDate: '1986-12-23',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-54',
    number: 54,
    title: 'The Constitution (Fifty-fourth Amendment) Act, 1986',
    year: 1986,
    summary:
      'Increased the salaries of High Court judges and the Chief Justice of India and changed the Second Schedule.',
    details:
      'It amended Articles 125 and 221 and the Second Schedule. It raised the salaries of the Chief Justice of India and the judges of the Supreme Court and High Courts and allowed future increases to be fixed without a constitutional amendment.',
    keyChanges: [
      'Raised the salaries of the Chief Justice of India and High Court judges.',
      'Amended the Second Schedule on salaries and allowances.',
    ],
    affectedProvisions: ['Articles 125, 221', 'Second Schedule'],
    assentDate: '1987-03-14',
    commencementDate: '1986-04-01',
    commencementNote:
      'The Act was deemed to have come into force on 1 April 1986, before the date of assent.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-53',
    number: 53,
    title: 'The Constitution (Fifty-third Amendment) Act, 1986',
    year: 1986,
    summary: 'Made special provision for the State of Mizoram.',
    details:
      'It inserted Article 371G to protect the customary law, social practices and land of the people of Mizoram and to restrict certain Parliamentary laws applied to the State.',
    keyChanges: ['Inserted Article 371G for Mizoram.'],
    affectedProvisions: ['Article 371G (inserted)'],
    assentDate: '1986-08-14',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-52',
    number: 52,
    title: 'The Constitution (Fifty-second Amendment) Act, 1985',
    year: 1985,
    summary: 'Introduced the anti-defection law through the Tenth Schedule.',
    details:
      'It amended Articles 101, 102, 190 and 191 and inserted the Tenth Schedule. It provided for disqualification of members of Parliament and State Legislatures who defected from their political party.',
    keyChanges: [
      'Inserted the Tenth Schedule on disqualification on the ground of defection.',
      'Amended Articles 101, 102, 190 and 191.',
    ],
    affectedProvisions: ['Articles 101, 102, 190, 191', 'Tenth Schedule'],
    assentDate: '1985-02-15',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-51',
    number: 51,
    title: 'The Constitution (Fifty-first Amendment) Act, 1984',
    year: 1984,
    summary:
      'Provided reservation for Scheduled Tribes in the Lok Sabha and State Assemblies of certain North-Eastern States.',
    details:
      'It amended Articles 330 and 332 to provide reservation of seats for Scheduled Tribes in Nagaland, Meghalaya, Mizoram and Arunachal Pradesh in the Lok Sabha, and in Meghalaya and Arunachal Pradesh Legislative Assemblies.',
    keyChanges: ['Provided Scheduled Tribe reservation in the named North-Eastern States.'],
    affectedProvisions: ['Articles 330, 332'],
    assentDate: '1985-04-29',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-50',
    number: 50,
    title: 'The Constitution (Fiftieth Amendment) Act, 1984',
    year: 1984,
    summary:
      'Allowed restrictions on Fundamental Rights for security personnel and intelligence and counter-intelligence bureaus.',
    details:
      'It amended Article 33 so that Parliament could restrict or abrogate the rights of members of the armed forces, forces charged with the protection of property and communication infrastructure, and intelligence or counter-intelligence bureaus and organisations.',
    keyChanges: [
      'Extended Article 33 to forces protecting property and communication infrastructure and to intelligence and counter-intelligence bureaus and organisations.',
    ],
    affectedProvisions: ['Article 33'],
    assentDate: '1984-09-11',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-49',
    number: 49,
    title: 'The Constitution (Forty-ninth Amendment) Act, 1984',
    year: 1984,
    summary:
      'Recognised Tripura as a tribal State and allowed a Tribal Areas Autonomous District Council.',
    details:
      'It amended Article 244 and the Fifth and Sixth Schedules. The change enabled the creation of the Tripura Tribal Areas Autonomous District Council.',
    keyChanges: [
      'Amended Article 244 and the Fifth and Sixth Schedules.',
      'Enabled the Tripura Tribal Areas Autonomous District Council.',
    ],
    affectedProvisions: ['Article 244', 'Fifth and Sixth Schedules'],
    assentDate: '1984-09-11',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-48',
    number: 48,
    title: 'The Constitution (Forty-eighth Amendment) Act, 1984',
    year: 1984,
    summary: 'Allowed President’s rule in Punjab to continue for up to two years.',
    details:
      'It amended Article 356 to extend the period for which President’s rule could continue in Punjab.',
    keyChanges: ['Permitted President’s rule in Punjab for up to two years.'],
    affectedProvisions: ['Article 356'],
    assentDate: '1984-08-26',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-47',
    number: 47,
    title: 'The Constitution (Forty-seventh Amendment) Act, 1984',
    year: 1984,
    summary:
      'Placed additional State land-reform laws under the protection of the Ninth Schedule in 1984.',
    details:
      'It amended the Ninth Schedule to add further State land-reform Acts and amendments to those Acts. Laws in the Ninth Schedule are protected from challenge on the ground that they violate Fundamental Rights.',
    keyChanges: [
      'Added further State land-reform Acts and their amendments to the Ninth Schedule.',
    ],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1984-08-26',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-46',
    number: 46,
    title: 'The Constitution (Forty-sixth Amendment) Act, 1982',
    year: 1982,
    summary:
      'Clarified and widened the taxation powers of the Union and States over sales and purchases of goods.',
    details:
      'It amended Articles 269, 286 and 366 and the Seventh Schedule. The changes addressed Supreme Court decisions on sales tax and clarified the scope of taxes on the sale or purchase of goods in inter-State and intra-State trade.',
    keyChanges: [
      'Amended Articles 269, 286 and 366 on sales tax.',
      'Changed the Seventh Schedule to clarify legislative powers over trade and commerce in goods.',
    ],
    affectedProvisions: ['Articles 269, 286, 366', 'Seventh Schedule'],
    assentDate: '1983-02-02',
    assentDateUnverified: true,
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-45',
    number: 45,
    title: 'The Constitution (Forty-fifth Amendment) Act, 1980',
    year: 1980,
    summary:
      'Extended reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians to 1990.',
    details:
      'It amended Article 334 to extend reservation in the Lok Sabha and State Legislative Assemblies for another ten years. The Act was deemed to have come into force on 25 January 1980.',
    keyChanges: ['Extended reservation of seats and Anglo-Indian nomination up to 1990.'],
    affectedProvisions: ['Article 334'],
    assentDate: '1980-04-14',
    commencementDate: '1980-01-25',
    commencementNote:
      'The Act was deemed to have come into force on 25 January 1980, before the date of assent.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-44',
    number: 44,
    title: 'The Constitution (Forty-fourth Amendment) Act, 1978',
    year: 1978,
    summary:
      'Removed the right to property as a Fundamental Right and reversed many Emergency-era changes.',
    details:
      'The amendment omitted Article 19(1)(f) and Article 31, and made the right to property a constitutional right under Article 300A. It also removed Articles 31D, 32A, 131A, 144A, 226A, 228A, 257A and 329A, strengthened the safeguards against President’s rule and national emergency, and restored the Lok Sabha and Assembly terms.',
    keyChanges: [
      'Removed the right to property from Fundamental Rights and inserted Article 300A.',
      'Repealed Articles 31D, 32A, 131A, 144A, 226A, 228A, 257A and 329A.',
      'Restored the normal term of the Lok Sabha and State Assemblies and tightened emergency safeguards.',
    ],
    affectedProvisions: ['Articles 19, 22, 31, 300A, 352, 356, 359, 360', 'Ninth Schedule'],
    assentDate: '1979-04-30',
    assentDateUnverified: true,
    commencementDate: '1979-06-20',
    commencementNote:
      'The Act came into force in stages by notification: 20 June 1979 for some sections and 1 August 1979 for other sections, under GSR 383(E), dated 19 June 1979. The Act leaves some commencement dates to notification.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-43',
    number: 43,
    title: 'The Constitution (Forty-third Amendment) Act, 1977',
    year: 1977,
    summary: 'Repealed several anti-freedom provisions added by the Forty-second Amendment.',
    details:
      'It amended Articles 145, 226, 228 and 366 and omitted Articles 31D, 32A, 131A, 144A, 226A and 228A. These changes removed restrictions on the jurisdiction of High Courts and the Supreme Court that had been introduced during the Emergency.',
    keyChanges: [
      'Omitted Articles 31D, 32A, 131A, 144A, 226A and 228A.',
      'Restored High Court powers in several matters.',
    ],
    affectedProvisions: ['Articles 31D, 32A, 131A, 144A, 145, 226, 226A, 228, 228A, 366'],
    assentDate: '1978-04-13',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-42',
    number: 42,
    title: 'The Constitution (Forty-second Amendment) Act, 1976',
    year: 1976,
    summary:
      'Amended many parts of the Constitution during the Emergency, including Fundamental Duties and Directive Principles.',
    details:
      'The amendment inserted Part IVA on Fundamental Duties, made Directive Principles take precedence over Fundamental Rights in certain cases, extended the terms of the Lok Sabha and State Assemblies, and curtailed judicial review. It also changed the description of India to “Sovereign Socialist Secular Democratic Republic” and added Articles 31D, 32A, 39A, 43A, 48A and others.',
    keyChanges: [
      'Inserted Part IVA and Article 51A on Fundamental Duties.',
      'Gave primacy to Directive Principles over Articles 14, 19 and 31 through Article 31C.',
      'Extended the Lok Sabha and State Assembly terms and curtailed judicial review.',
    ],
    affectedProvisions: ['Part IVA', 'Articles 31C, 39A, 43A, 48A, 51A, 368', 'Seventh Schedule'],
    assentDate: '1976-12-18',
    assentDateUnverified: true,
    commencementDate: '1977-01-03',
    commencementNote:
      'The provisions came into force in stages: 3 January 1977 for most sections, 1 February 1977 for others, and 1 April 1977 for section 27, as notified by GSR 2(E), dated 3 January 1977.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-41',
    number: 41,
    title: 'The Constitution (Forty-first Amendment) Act, 1976',
    year: 1976,
    summary:
      'Raised the retirement age of Chairpersons and members of Public Service Commissions from 60 to 62.',
    details:
      'It amended Article 316 to increase the retirement age for the Chairperson and members of the Union and State Public Service Commissions.',
    keyChanges: ['Raised the retirement age for Public Service Commission members from 60 to 62.'],
    affectedProvisions: ['Article 316'],
    assentDate: '1976-09-07',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-40',
    number: 40,
    title: 'The Constitution (Fortieth Amendment) Act, 1976',
    year: 1976,
    summary: 'Enabled Parliament to make laws for the Exclusive Economic Zone.',
    details:
      'It amended Article 297 and the Ninth Schedule. It allowed Parliament to make laws for the Exclusive Economic Zone and vested mineral wealth in the Union of India.',
    keyChanges: [
      'Amended Article 297 to cover the Exclusive Economic Zone.',
      'Added land-reform and other laws to the Ninth Schedule.',
    ],
    affectedProvisions: ['Article 297', 'Ninth Schedule'],
    assentDate: '1976-05-27',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-39',
    number: 39,
    title: 'The Constitution (Thirty-ninth Amendment) Act, 1975',
    year: 1975,
    summary:
      'Placed restrictions on judicial review of the election of the Prime Minister and other high offices.',
    details:
      'It amended Articles 71 and 329, inserted Article 329A and amended the Ninth Schedule. It barred court proceedings in election disputes concerning the President, Vice-President, Speaker and Prime Minister and placed certain election laws in the Ninth Schedule.',
    keyChanges: [
      'Inserted Article 329A on election disputes involving the Prime Minister and other offices.',
      'Placed certain election laws in the Ninth Schedule.',
    ],
    affectedProvisions: ['Articles 71, 329, 329A', 'Ninth Schedule'],
    assentDate: '1975-08-10',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-38',
    number: 38,
    title: 'The Constitution (Thirty-eighth Amendment) Act, 1975',
    year: 1975,
    summary:
      'Expanded the ordinance-making power of the President and Governors and changed emergency provisions.',
    details:
      'It amended Articles 123, 213, 239B, 352, 356, 359 and 360. It made the satisfaction of the President or Governor on the issue of an ordinance beyond judicial review and changed certain emergency provisions.',
    keyChanges: [
      'Made the President’s and Governors’ satisfaction in ordinance matters final.',
      'Amended provisions on emergency and President’s rule.',
    ],
    affectedProvisions: ['Articles 123, 213, 239B, 352, 356, 359, 360'],
    assentDate: '1975-08-01',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-37',
    number: 37,
    title: 'The Constitution (Thirty-seventh Amendment) Act, 1975',
    year: 1975,
    summary: 'Provided for a Legislative Assembly and Council of Ministers for Arunachal Pradesh.',
    details:
      'It amended Articles 239A and 240 to extend the provisions for a Legislature and Council of Ministers to the Union territory of Arunachal Pradesh.',
    keyChanges: ['Extended Articles 239A and 240 to Arunachal Pradesh.'],
    affectedProvisions: ['Articles 239A, 240'],
    assentDate: '1975-05-03',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-36',
    number: 36,
    title: 'The Constitution (Thirty-sixth Amendment) Act, 1975',
    year: 1975,
    summary: 'Made Sikkim a full State of India.',
    details:
      'It inserted Article 371F and omitted Article 2A and the Tenth Schedule. Sikkim became a State with special provisions, and the First and Fourth Schedules were amended for its representation.',
    keyChanges: [
      'Made Sikkim a State of India.',
      'Inserted Article 371F with special provisions for Sikkim.',
      'Omitted Article 2A and the Tenth Schedule.',
    ],
    affectedProvisions: ['Articles 2A, 80, 81, 371F', 'First, Fourth and Tenth Schedules'],
    assentDate: '1975-05-16',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-35',
    number: 35,
    title: 'The Constitution (Thirty-fifth Amendment) Act, 1974',
    year: 1974,
    summary: 'Gave Sikkim associate-State status with India.',
    details:
      'It amended Articles 80 and 81, inserted Article 2A and the Tenth Schedule. The Tenth Schedule set out the terms for Sikkim to become an associate State of the Indian Union.',
    keyChanges: [
      'Inserted Article 2A on Sikkim’s association with the Union.',
      'Inserted the Tenth Schedule with the terms of association.',
    ],
    affectedProvisions: ['Articles 2A, 80, 81', 'Tenth Schedule (inserted)'],
    assentDate: '1975-02-22',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-34',
    number: 34,
    title: 'The Constitution (Thirty-fourth Amendment) Act, 1974',
    year: 1974,
    summary: 'Added further land-reform laws to the Ninth Schedule.',
    details: 'It amended the Ninth Schedule to include more land-reform Acts and their amendments.',
    keyChanges: ['Added land-reform laws and amendments to the Ninth Schedule.'],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1974-09-07',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-33',
    number: 33,
    title: 'The Constitution (Thirty-third Amendment) Act, 1974',
    year: 1974,
    summary: 'Set a procedure for the resignation of members of Parliament and State Legislatures.',
    details:
      'It amended Articles 101 and 190. It prescribed how a member could resign and required the Speaker or Chairperson to verify and accept the resignation.',
    keyChanges: ['Set out the resignation procedure and the Speaker’s duty to verify it.'],
    affectedProvisions: ['Articles 101, 190'],
    assentDate: '1974-05-19',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-32',
    number: 32,
    title: 'The Constitution (Thirty-second Amendment) Act, 1973',
    year: 1973,
    summary:
      'Gave special protection to regional rights in the Telangana and Andhra regions of Andhra Pradesh.',
    details:
      'It amended Article 371, inserted Articles 371D and 371E, and changed the Seventh Schedule. Article 371D provided special arrangements for the regions of Andhra Pradesh, and Article 371E allowed a Central University in the State.',
    keyChanges: [
      'Inserted Article 371D for regional development and employment opportunities in Andhra Pradesh.',
      'Inserted Article 371E for a Central University in Andhra Pradesh.',
    ],
    affectedProvisions: ['Articles 371, 371D, 371E', 'Seventh Schedule'],
    assentDate: '1974-05-03',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-31',
    number: 31,
    title: 'The Constitution (Thirty-first Amendment) Act, 1973',
    year: 1973,
    summary:
      'Increased the size of the Lok Sabha and adjusted seats for the new North-Eastern States.',
    details:
      'It amended Articles 81, 330 and 332. The Lok Sabha was enlarged from 525 to 545 seats, with adjustments after the 1971 Delimitation and for the new States in the North-East.',
    keyChanges: [
      'Raised the maximum strength of the Lok Sabha to 545 seats.',
      'Adjusted reserved seats after the 1971 census and the creation of new States.',
    ],
    affectedProvisions: ['Articles 81, 330, 332'],
    assentDate: '1973-10-17',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-30',
    number: 30,
    title: 'The Constitution (Thirtieth Amendment) Act, 1972',
    year: 1972,
    summary:
      'Changed the basis for civil appeals to the Supreme Court from a value test to a substantial question of law.',
    details:
      'It amended Article 133. A civil appeal to the Supreme Court would now lie where the case involved a substantial question of law, instead of depending on the monetary value of the suit.',
    keyChanges: [
      'Replaced the value criterion for civil appeals with the substantial question of law test.',
    ],
    affectedProvisions: ['Article 133'],
    assentDate: '1973-02-22',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-29',
    number: 29,
    title: 'The Constitution (Twenty-ninth Amendment) Act, 1972',
    year: 1972,
    summary: 'Added Kerala land-reform laws to the Ninth Schedule.',
    details:
      'It amended the Ninth Schedule to include the Kerala land reform Acts and amendments to those Acts, protecting them from challenge on Fundamental Rights grounds.',
    keyChanges: ['Added Kerala land-reform laws and their amendments to the Ninth Schedule.'],
    affectedProvisions: ['Ninth Schedule'],
    assentDate: '1972-06-09',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-28',
    number: 28,
    title: 'The Constitution (Twenty-eighth Amendment) Act, 1972',
    year: 1972,
    summary:
      'Removed Article 314 and made Civil Service rules uniform for officers appointed before and after independence.',
    details:
      'It inserted Article 312A and omitted Article 314. It allowed Parliament to regulate the conditions of service of persons who had been members of the Secretary of State for India services and to make rules for civil servants more uniform.',
    keyChanges: [
      'Inserted Article 312A on the power of Parliament to regulate certain civil-service conditions.',
      'Omitted Article 314.',
    ],
    affectedProvisions: ['Articles 312A, 314'],
    assentDate: '1972-08-27',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-27',
    number: 27,
    title: 'The Constitution (Twenty-seventh Amendment) Act, 1971',
    year: 1971,
    summary:
      'Reorganised Mizoram as a Union territory with its own Legislature and Council of Ministers.',
    details:
      'It amended Articles 239A and 240 and inserted Articles 239B and 371C. Mizoram became a Union territory with a Legislature and Council of Ministers, and Article 371C made special provision for the administration of the region.',
    keyChanges: [
      'Made Mizoram a Union territory with a Legislature and Council of Ministers.',
      'Inserted Article 239B on ordinances and Article 371C for the hill areas of Manipur.',
    ],
    affectedProvisions: ['Articles 239A, 239B, 240, 371C'],
    assentDate: '1971-12-30',
    commencementDate: '1971-12-30',
    commencementNote:
      'Sections 1 and 3 came into force on 30 December 1971. Sections 2, 4 and 5 came into force on 15 February 1972, as notified in the Gazette.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-26',
    number: 26,
    title: 'The Constitution (Twenty-sixth Amendment) Act, 1971',
    year: 1971,
    summary:
      'Abolished privy purses and the special privileges of former rulers of princely States.',
    details:
      'It amended Article 366, inserted Article 363A, and omitted Articles 291 and 362. The amendment ended the payment of privy purses and removed the recognition of the rulers of former Indian States.',
    keyChanges: [
      'Abolished privy purses paid to former rulers.',
      'Omitted Articles 291 and 362 and inserted Article 363A.',
    ],
    affectedProvisions: ['Articles 291, 362, 363A, 366'],
    assentDate: '1971-12-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-25',
    number: 25,
    title: 'The Constitution (Twenty-fifth Amendment) Act, 1971',
    year: 1971,
    summary:
      'Restricted the right to property and protected laws that implement Directive Principles.',
    details:
      'It amended Article 31 and inserted Article 31C. It curtailed the right to property by allowing the State to acquire private property for public purposes and by limiting court review of the compensation amount. Article 31C protected laws implementing clauses (b) and (c) of Article 39 from challenge under Articles 14, 19 and 31.',
    keyChanges: [
      'Inserted Article 31C to protect laws implementing Directive Principles under Article 39(b) and (c).',
      'Changed Article 31 on the acquisition of private property and compensation.',
    ],
    affectedProvisions: ['Article 31', 'Article 31C (inserted)'],
    assentDate: '1972-04-20',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-24',
    number: 24,
    title: 'The Constitution (Twenty-fourth Amendment) Act, 1971',
    year: 1971,
    summary: 'Confirmed that Parliament can amend Fundamental Rights by following Article 368.',
    details:
      'It amended Articles 13 and 368. It added Article 13(4) and made it clear that a constitutional amendment passed under Article 368 would not be void merely because it affected a Fundamental Right. It also made it compulsory for the President to give assent to a Constitution Amendment Bill.',
    keyChanges: [
      'Added Article 13(4) to protect constitutional amendments from challenge under Article 13.',
      'Made the President bound to give assent to a Constitution Amendment Bill.',
    ],
    affectedProvisions: ['Articles 13, 368'],
    assentDate: '1971-11-05',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-23',
    number: 23,
    title: 'The Constitution (Twenty-third Amendment) Act, 1969',
    year: 1969,
    summary:
      'Discontinued Scheduled Tribe reservation in Nagaland and extended reservation of seats to 1980.',
    details:
      'It amended Articles 330, 332, 333 and 334. It ended reservation of seats for Scheduled Tribes in Nagaland, limited the nomination of Anglo-Indians to one member in a State Assembly, and extended reservation for Scheduled Castes and Scheduled Tribes and Anglo-Indian representation to 1980.',
    keyChanges: [
      'Discontinued Scheduled Tribe reservation in Nagaland.',
      'Limited Anglo-Indian nomination to a State Assembly to one member.',
      'Extended reservation of seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians up to 1980.',
    ],
    affectedProvisions: ['Articles 330, 332, 333, 334'],
    assentDate: '1970-01-23',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-22',
    number: 22,
    title: 'The Constitution (Twenty-second Amendment) Act, 1969',
    year: 1969,
    summary: 'Provided for an autonomous State within Assam and inserted Article 371B.',
    details:
      'It amended Article 275 and inserted Articles 244A and 371B. Article 244A allowed Parliament to create an autonomous State within Assam, and Article 371B gave special provision for the State of Assam.',
    keyChanges: [
      'Inserted Article 244A for an autonomous State within Assam.',
      'Inserted Article 371B for the State of Assam.',
      'Amended Article 275 on grants-in-aid.',
    ],
    affectedProvisions: ['Articles 244A, 275, 371B'],
    assentDate: '1969-09-25',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-21',
    number: 21,
    title: 'The Constitution (Twenty-first Amendment) Act, 1967',
    year: 1967,
    summary: 'Added Sindhi to the Eighth Schedule.',
    details: 'It amended the Eighth Schedule to include Sindhi as one of the languages of India.',
    keyChanges: ['Included Sindhi in the Eighth Schedule.'],
    affectedProvisions: ['Eighth Schedule'],
    assentDate: '1967-04-10',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-20',
    number: 20,
    title: 'The Constitution (Twentieth Amendment) Act, 1966',
    year: 1966,
    summary:
      'Validated the appointment, posting, promotion and transfer of certain district judges.',
    details:
      'It inserted Article 233A. The amendment protected judgments, decrees, orders and sentences passed by judges whose appointments had been questioned after Supreme Court decisions on Article 233.',
    keyChanges: [
      'Inserted Article 233A to validate the appointment and work of certain district judges.',
    ],
    affectedProvisions: ['Article 233A (inserted)'],
    assentDate: '1966-12-22',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-19',
    number: 19,
    title: 'The Constitution (Nineteenth Amendment) Act, 1966',
    year: 1966,
    summary: 'Abolished election tribunals and gave election-petition work to High Courts.',
    details:
      'It amended Article 324. Election petitions would now be tried by the High Courts in the States instead of by separate election tribunals.',
    keyChanges: [
      'Removed election tribunals and provided for trial of election petitions by High Courts.',
    ],
    affectedProvisions: ['Article 324'],
    assentDate: '1966-12-11',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-18',
    number: 18,
    title: 'The Constitution (Eighteenth Amendment) Act, 1966',
    year: 1966,
    summary: 'Extended Article 3 to permit the reorganisation of Union territories.',
    details:
      'It amended Article 3 so that the reference to a State included a Union territory in the context of forming new States and changing areas, boundaries or names.',
    keyChanges: ['Extended Article 3 to Union territories.'],
    affectedProvisions: ['Article 3'],
    assentDate: '1966-08-27',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-17',
    number: 17,
    title: 'The Constitution (Seventeenth Amendment) Act, 1964',
    year: 1964,
    summary: 'Placed more land-acquisition laws under the protection of the Ninth Schedule.',
    details:
      'It amended Article 31A and the Ninth Schedule. The amendment secured the validity of laws for the acquisition of estates and added such laws to the Ninth Schedule.',
    keyChanges: ['Amended Article 31A.', 'Added land-acquisition laws to the Ninth Schedule.'],
    affectedProvisions: ['Article 31A', 'Ninth Schedule'],
    assentDate: '1964-06-20',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-16',
    number: 16,
    title: 'The Constitution (Sixteenth Amendment) Act, 1963',
    year: 1963,
    summary:
      'Added the sovereignty and integrity of India as a ground for restricting speech and changed the oath forms.',
    details:
      'It amended Articles 19, 84 and 173 and the Third Schedule. It made it obligatory for candidates and legislators to affirm their allegiance to the Constitution, and added sovereignty and integrity of India to the grounds in Article 19(2).',
    keyChanges: [
      'Added sovereignty and integrity of India to Article 19(2).',
      'Changed the oaths in the Third Schedule and the requirements for candidates and legislators.',
    ],
    affectedProvisions: ['Articles 19, 84, 173', 'Third Schedule'],
    assentDate: '1963-10-05',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-15',
    number: 15,
    title: 'The Constitution (Fifteenth Amendment) Act, 1963',
    year: 1963,
    summary:
      'Raised the retirement age of High Court judges from 60 to 62 and made other changes to the judiciary.',
    details:
      'It amended several articles on the appointment, transfer, salary and retirement of judges. It also inserted Article 224A to allow retired judges to sit in High Courts, and changed the Seventh Schedule.',
    keyChanges: [
      'Raised the retirement age of High Court judges from 60 to 62.',
      'Inserted Article 224A for the attendance of retired High Court judges.',
      'Amended provisions on High Court judges and the Seventh Schedule.',
    ],
    affectedProvisions: [
      'Articles 124, 128, 217, 222, 224, 224A, 226, 297, 311, 316',
      'Seventh Schedule',
    ],
    assentDate: '1963-10-05',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-14',
    number: 14,
    title: 'The Constitution (Fourteenth Amendment) Act, 1962',
    year: 1962,
    summary:
      'Integrated Pondicherry and made provision for legislatures in Himachal Pradesh, Tripura, Manipur and Goa.',
    details:
      'It amended Articles 81 and 240, inserted Article 239A, and changed the First and Fourth Schedules. Pondicherry became a Union territory of India and provision was made for Legislative Assemblies in the named Union territories.',
    keyChanges: [
      'Provided for the incorporation of Pondicherry and added it to the First Schedule.',
      'Inserted Article 239A for the creation of Legislative Assemblies for certain Union territories.',
      'Changed the Fourth Schedule and the representation in the Lok Sabha.',
    ],
    affectedProvisions: ['Articles 81, 239A, 240', 'First and Fourth Schedules'],
    assentDate: '1962-12-28',
    commencementNote:
      'Section 3 and clause (a) of section 5 were deemed to have come into force on 16 August 1962. The Act leaves the general commencement date to notification by the Central Government; one date is not given here.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-13',
    number: 13,
    title: 'The Constitution (Thirteenth Amendment) Act, 1962',
    year: 1962,
    summary: 'Created the State of Nagaland and gave it special protection under Article 371A.',
    details:
      'It amended Article 170 and inserted Article 371A. Article 371A protects Naga customary law and land and restricts the application of laws made by Parliament to Nagaland in certain matters.',
    keyChanges: [
      'Formed the State of Nagaland.',
      'Inserted Article 371A to protect the customs, land and resources of the Naga people.',
    ],
    affectedProvisions: ['Article 170', 'Article 371A (inserted)'],
    assentDate: '1962-12-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-12',
    number: 12,
    title: 'The Constitution (Twelfth Amendment) Act, 1962',
    year: 1962,
    summary: 'Incorporated Goa, Daman and Diu as a Union territory.',
    details:
      'It amended Article 240 and the First Schedule. Goa, Daman and Diu, which had been acquired from Portugal, became a Union territory of India.',
    keyChanges: ['Added Goa, Daman and Diu to the First Schedule as a Union territory.'],
    affectedProvisions: ['Article 240', 'First Schedule'],
    assentDate: '1962-03-27',
    commencementDate: '1961-12-20',
    commencementNote:
      'The Act was deemed to have come into force on 20 December 1961, before the date of assent.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-11',
    number: 11,
    title: 'The Constitution (Eleventh Amendment) Act, 1961',
    year: 1961,
    summary:
      'Changed the election of the Vice-President and protected the election of the President and Vice-President from certain challenges.',
    details:
      'It amended Articles 66 and 71. The Vice-President would now be elected by an electoral college of the members of both Houses of Parliament, instead of by a joint sitting. It also protected the election of the President and Vice-President from challenge on the ground of a vacancy in the electoral college.',
    keyChanges: [
      'Provided for election of the Vice-President by an electoral college of both Houses of Parliament.',
      'Protected the election of the President and Vice-President from challenge on the ground of vacancies in the electoral college.',
    ],
    affectedProvisions: ['Articles 66, 71'],
    assentDate: '1961-12-19',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-10',
    number: 10,
    title: 'The Constitution (Tenth Amendment) Act, 1961',
    year: 1961,
    summary: 'Incorporated Dadra and Nagar Haveli as a Union territory.',
    details:
      'It amended Article 240 and the First Schedule. Dadra and Nagar Haveli, which had been freed from Portuguese rule, became a Union territory of India.',
    keyChanges: ['Added Dadra and Nagar Haveli to the First Schedule as a Union territory.'],
    affectedProvisions: ['Article 240', 'First Schedule'],
    assentDate: '1961-08-16',
    assentDateUnverified: true,
    commencementDate: '1961-08-11',
    commencementNote:
      'The Act was deemed to have come into force on 11 August 1961, before the date of assent.',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-9',
    number: 9,
    title: 'The Constitution (Ninth Amendment) Act, 1960',
    year: 1960,
    summary: 'Adjusted the First Schedule after a boundary agreement with Pakistan.',
    details:
      'The amendment changed the First Schedule to give effect to the agreement with Pakistan on the demarcation of border areas. It made small changes to the territory of India.',
    keyChanges: [
      'Adjusted the description of Indian territory in the First Schedule after the Pakistan border agreement.',
    ],
    affectedProvisions: ['First Schedule'],
    assentDate: '1960-12-28',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-8',
    number: 8,
    title: 'The Constitution (Eighth Amendment) Act, 1959',
    year: 1959,
    summary:
      'Extended reserved seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians to 1970.',
    details:
      'It amended Article 334 to extend the period of reservation of seats in the Lok Sabha and State Legislative Assemblies. The reservation was extended from 1960 to 1970.',
    keyChanges: [
      'Extended reserved seats for Scheduled Castes, Scheduled Tribes and Anglo-Indians by ten years.',
    ],
    affectedProvisions: ['Article 334'],
    assentDate: '1960-01-05',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-7',
    number: 7,
    title: 'The Constitution (Seventh Amendment) Act, 1956',
    year: 1956,
    summary: 'Reorganised States on a linguistic basis and introduced Union territories.',
    details:
      'The amendment implemented the States Reorganisation Act. It abolished the old Classes A, B, C and D of States, created Union territories, and amended a large number of articles and four Schedules to fit the new map of India.',
    keyChanges: [
      'Abolished the old four classes of States and created Union territories.',
      'Amended the First, Second, Fourth and Seventh Schedules.',
      'Inserted Articles 258A, 290A, 298, 350A, 350B, 371, 372A and 378A.',
    ],
    affectedProvisions: [
      'Part VIII',
      'Articles 1, 3, 80–82, 131, 153, 168, 170, 216, 217, 220, 222, 224, 230–232',
      'First, Second, Fourth and Seventh Schedules',
    ],
    assentDate: '1956-08-31',
    assentDateUnverified: true,
    commencementDate: '1956-11-01',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-6',
    number: 6,
    title: 'The Constitution (Sixth Amendment) Act, 1956',
    year: 1956,
    summary: 'Adjusted taxation powers over inter-State trade and commerce.',
    details:
      'It amended Articles 269 and 286 and the Seventh Schedule. The change clarified which taxes on inter-State sales and purchases could be levied by the Union and the States.',
    keyChanges: [
      'Amended Articles 269 and 286 on taxes on inter-State trade.',
      'Changed the Union List and State List in the Seventh Schedule.',
    ],
    affectedProvisions: ['Articles 269, 286', 'Seventh Schedule'],
    assentDate: '1956-09-11',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-5',
    number: 5,
    title: 'The Constitution (Fifth Amendment) Act, 1955',
    year: 1955,
    summary:
      'Gave the President power to set a time limit for State Legislatures to comment on changes to State boundaries.',
    details:
      'It amended Article 3. The President could now fix a time limit for a State Legislature to give its views on a Bill that changed the area, boundary or name of a State. The President could also extend the limit.',
    keyChanges: [
      'Enabled the President to set and extend a time limit for State Legislature views under Article 3.',
    ],
    affectedProvisions: ['Article 3'],
    assentDate: '1955-12-24',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-4',
    number: 4,
    title: 'The Constitution (Fourth Amendment) Act, 1955',
    year: 1955,
    summary:
      'Clarified the State power to acquire private property and added land-reform laws to the Ninth Schedule.',
    details:
      'It amended Articles 31, 31A and 305 and the Ninth Schedule. The changes gave the State more scope to acquire property for public purposes and to place limits on holdings of agricultural land.',
    keyChanges: [
      'Amended the property-rights provisions in Articles 31 and 31A.',
      'Placed more land-reform laws in the Ninth Schedule.',
    ],
    affectedProvisions: ['Articles 31, 31A, 305', 'Ninth Schedule'],
    assentDate: '1955-04-27',
    assentDateUnverified: true,
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-3',
    number: 3,
    title: 'The Constitution (Third Amendment) Act, 1954',
    year: 1954,
    summary: 'Brought essential commodities under the Concurrent List.',
    details:
      'The amendment changed entry 33 of the Concurrent List in the Seventh Schedule. It covered foodstuffs, cattle fodder, raw cotton and raw jute, so both Parliament and State Legislatures could make laws on them.',
    keyChanges: [
      'Amended entry 33 of the Concurrent List in the Seventh Schedule.',
      'Covered foodstuffs, cattle fodder, raw cotton and raw jute.',
    ],
    affectedProvisions: ['Seventh Schedule, Concurrent List, entry 33'],
    assentDate: '1955-02-22',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-2',
    number: 2,
    title: 'The Constitution (Second Amendment) Act, 1952',
    year: 1952,
    summary: 'Removed the population ceiling for a single parliamentary constituency.',
    details:
      'It amended Article 81(1)(b) to remove the upper limit of 750,000 people for one parliamentary seat. This allowed one member to represent a larger population.',
    keyChanges: ['Removed the 750,000 population ceiling for a Lok Sabha constituency.'],
    affectedProvisions: ['Article 81(1)(b)'],
    assentDate: '1953-05-01',
    source: OFFICIAL_SOURCE_URL,
  },
  {
    id: 'amendment-1',
    number: 1,
    title: 'The Constitution (First Amendment) Act, 1951',
    year: 1951,
    summary:
      'Added reasonable restrictions on freedom of speech and protected land-reform laws from court challenge.',
    details:
      'The amendment added new grounds to Article 19(2), inserted Articles 31A and 31B, and created the Ninth Schedule. Laws placed in the Ninth Schedule were protected from challenge on the ground that they violated Fundamental Rights.',
    keyChanges: [
      'Added public order, decency, morality, contempt of court, defamation and incitement to offence as grounds for restricting speech.',
      'Created the Ninth Schedule to protect land-reform laws.',
      'Enabled special provisions for socially and educationally backward classes, Scheduled Castes and Scheduled Tribes.',
    ],
    affectedProvisions: [
      'Articles 15, 19, 31A, 31B, 85, 87, 174, 176, 341, 342, 372, 376',
      'Ninth Schedule',
    ],
    assentDate: '1951-06-18',
    source: OFFICIAL_SOURCE_URL,
  },
];

export const constitutionAmendments: ConstitutionalAmendment[] = amendmentRecords.map(
  (amendment) => ({
    ...amendment,
    verification: assessVerification(amendment),
  }),
);

export function getAmendmentById(amendmentId: string | undefined) {
  return constitutionAmendments.find((amendment) => amendment.id === amendmentId);
}

export function getAmendmentPosition(amendmentId: string) {
  const index = constitutionAmendments.findIndex((amendment) => amendment.id === amendmentId);
  const safeIndex = index < 0 ? 0 : index;
  return {
    index: safeIndex,
    total: constitutionAmendments.length,
    previous: safeIndex > 0 ? constitutionAmendments[safeIndex - 1] : undefined,
    next:
      index >= 0 && safeIndex < constitutionAmendments.length - 1
        ? constitutionAmendments[safeIndex + 1]
        : undefined,
  };
}
