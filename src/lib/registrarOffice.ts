import profileDetails from '../data/registrarProfileDetails.json';
import type { ProViceChancellorMember, ProViceChancellorOffice } from './proViceChancellorOffice';

export type RegistrarMember = ProViceChancellorMember;
export type RegistrarOffice = ProViceChancellorOffice;

const baseRegistrarOffice: RegistrarOffice = {
  leader: { id: 'registrar', name: 'Prof. Dr. Muhammad Sohail Sajid', designation: 'Chairman / Registrar', email: 'drsohailuaf@uaf.edu.pk', phone: '+92 41 9200161', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/cd8ea83d-59b7-4f6d-a76f-10bd0c8a018f.jpg' },
  staff: [
    { id: 'feeza-saddique', name: 'Ms. Feeza Saddique', designation: 'Reference Assistant', email: 'feeza.siddique@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2101', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/6656df54-b9c9-4031-8c39-87a3262b65ca.jpg' },
    { id: 'muhammad-sarfraz-hussain', name: 'Mr. Muhammad Sarfraz Hussain', designation: 'Deputy Registrar', email: 'drg@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2107', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/fb2dc2a2-4ba6-4433-bc0a-8af701ab638f.jpeg' },
    { id: 'asma-hameed', name: 'Ms. Asma Hameed', designation: 'Research Assistant / Research Assistant', email: 'asmahameeduaf@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 3703', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/b24255ac-737b-4fde-b8be-7f230efaea33.gif' },
    { id: 'muhammad-usman-ali', name: 'Mr. Muhammad Usman Ali', designation: 'Deputy Registrar', email: 'drsrb@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2110', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/a8c19a01-0a7f-4c35-bf87-24ee3ca3ad25.jpg' },
    { id: 'muhammad-hassan', name: 'Mr. Muhammad Hassan', designation: 'Deputy Registrar', email: 'hassanro@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2101', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/05a4f206-b9e4-4f1c-a5e3-a35cc01b2129.JPG' },
    { id: 'sarfraz-rizwan', name: 'Mr. Sarfraz Rizwan', designation: 'Deputy Registrar', email: 'drc@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2110', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/51290533-92b5-480b-ad66-5d7ed73afdc5.jpeg' },
    { id: 'shafqat-nadeem', name: 'Mr. Shafqat Nadeem', designation: 'Assistant Registrar', email: 'shafqatnadeem@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2122', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/c91f373f-053b-44a3-b387-24e733fbe80b.jpeg' },
    { id: 'ijaz-talib', name: 'Mr. Ijaz Talib', designation: 'Admin Officer', email: 'ijaz.talib@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2113', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/945c9f2d-8077-49bf-9fad-8807294d5ba4.jpg' },
    { id: 'abdul-shakoor', name: 'Mr. Abdul Shakoor', designation: 'Research Assistant', email: 'abdul.shakoor@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 2126', image: 'https://web.uaf.edu.pk/UploadFiles/StaffPic/fd064005-7438-40a6-9b45-90e916189ea1.jpg' },
  ],
  phone: '+92 41 9200161',
  address: 'University of Agriculture, Agriculture University Road, Faisalabad, Pakistan 38000',
  hours: 'Monday to Friday, 8:00 AM to 4:00 PM',
};

// Fill older saved office records with public profile fields while preserving editor changes.
export function withRegistrarProfileDetails(office: RegistrarOffice): RegistrarOffice {
  const originals = [baseRegistrarOffice.leader, ...baseRegistrarOffice.staff];
  const enrich = (member: RegistrarMember): RegistrarMember => {
    const original = originals.find((item) => item.id === member.id && item.name === member.name);
    const details = (profileDetails as Record<string, Partial<RegistrarMember>>)[member.id];
    return original && details ? { ...details, ...member } : member;
  };
  return { ...office, leader: enrich(office.leader), staff: office.staff.map(enrich) };
}

export const initialRegistrarOffice = withRegistrarProfileDetails(baseRegistrarOffice);
