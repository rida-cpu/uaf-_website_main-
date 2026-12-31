import type { DirectoryProfile } from '../components/DirectoryPersonProfile';

export type ProViceChancellorMember = DirectoryProfile & { id: string };
export type ProViceChancellorOffice = {
  leader: ProViceChancellorMember;
  staff: ProViceChancellorMember[];
  phone: string;
  address: string;
  hours: string;
};

export const initialProViceChancellorOffice: ProViceChancellorOffice = {
  leader: {
    id: 'pro-vice-chancellor', name: '', designation: '',
  },
  staff: [],
  phone: '+92 41 9200161',
  address: 'University of Agriculture, Agriculture University Road, Faisalabad, Pakistan 38000',
  hours: 'Monday to Friday, 8:00 AM to 4:00 PM',
};
