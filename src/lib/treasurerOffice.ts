import data from '../data/treasurerOffice.json';
import type { ProViceChancellorOffice } from './proViceChancellorOffice';

export type TreasurerOffice = ProViceChancellorOffice;
export const initialTreasurerOffice: TreasurerOffice = data;
