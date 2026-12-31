'use client';

import { useMemo } from 'react';
import type { DirectoryProfile } from '../components/DirectoryPersonProfile';
import { useFacultyStore } from './facultyStore';

export type ManagedDirectoryMember = DirectoryProfile & { id: string };

/** Reads faculty directory entries from the same store edited by the admin manager. */
export function useManagedFacultyDirectory(departmentId: string): ManagedDirectoryMember[] {
  const { store } = useFacultyStore();
  return useMemo(() => {
    const department = store.departmentDetails[departmentId];
    return (department?.staffList || []).map((member, index) => ({
      id: `${departmentId}-${(member.email || member.name || String(index)).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: member.name,
      designation: member.designation,
      image: member.image,
      email: member.email,
      secondaryEmail: member.secondaryEmail,
      phone: member.phone,
      address: member.address,
      education: member.qualification,
      specialization: member.specialization,
      researchAreas: member.researchAreas,
      hecApprovedSupervisor: member.hecApprovedSupervisor,
    }));
  }, [departmentId, store]);
}
