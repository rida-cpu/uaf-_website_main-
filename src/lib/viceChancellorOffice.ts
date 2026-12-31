export type OfficePerson = {
  id: string;
  name: string;
  designation: string;
  email: string;
  extension: string;
  image?: string;
  uafProfileId?: string;
  secondaryEmail?: string;
  address?: string;
  education?: string;
  specialization?: string;
  biography?: string;
  responsibilities?: string;
};

export const officePhone = '+92 41 9200161';
export const vcBookingUrl = 'https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled';

// Public directory records. The office API can replace these with database records.
export const officePeople: OfficePerson[] = [
  { id: 'vice-chancellor', uafProfileId: '305', name: 'Prof. Dr. Zulfiqar Ali', designation: 'Vice Chancellor / Professor', email: 'vc@uaf.edu.pk', extension: '2000' },
  { id: 'technical-staff-officer', uafProfileId: '649', name: 'Mr. Muhammad Asif Saddique', designation: 'Technical Staff Officer / Deputy Registrar', email: 'rana.asif@uaf.edu.pk', extension: '2007' },
  { id: 'secretary', uafProfileId: '824', name: 'Ms. Sumia Shahid', designation: 'Secretary to Vice Chancellor', email: 'sumia@uaf.edu.pk', extension: '2024' },
  { id: 'assistant-registrar', uafProfileId: '860', name: 'Mr. Ali Raza Khan', designation: 'Assistant Registrar', email: 'ali.raza@uaf.edu.pk', extension: '2003' },
  { id: 'junior-clerk', uafProfileId: '581', name: 'Mr. Muhammad Aleem', designation: 'Junior Clerk', email: 'aleemking_77@uaf.edu.pk', extension: '3701' },
];
