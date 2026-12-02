import {
  sortTr,
  type PublicDepartment,
  type PublicDoctor,
  type PublicHospitalInfo,
  type PublicInsurer,
} from '@medicare/shared';
import { departments } from '../../../prisma/seed/data/departments';
import { doctors } from '../../../prisma/seed/data/doctors';
import { hospital } from '../../../prisma/seed/data/hospital';
import { insurers } from '../../../prisma/seed/data/insurers';

/**
 * Public data for the website. Phase 1 reads the seed files directly;
 * phase 2 swaps these functions for Prisma queries with the same return types.
 */
export function listDepartments(): PublicDepartment[] {
  return [...departments]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map(({ displayOrder: _order, ...department }) => ({
      ...department,
      doctorCount: doctors.filter((d) => d.departmentCode === department.code).length,
    }));
}

export function listDoctors(departmentSlug?: string): PublicDoctor[] {
  const bySlug = new Map(departments.map((d) => [d.code, d]));
  const list = doctors
    .map((doctor): PublicDoctor | null => {
      const department = bySlug.get(doctor.departmentCode);
      if (!department) return null;
      return {
        id: doctor.id,
        title: doctor.title,
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        department: {
          code: department.code,
          slug: department.slug,
          name: department.name,
          icon: department.icon,
        },
        specialty: doctor.specialty,
        languages: doctor.languages,
        experienceYears: doctor.experienceYears,
      };
    })
    .filter((d): d is PublicDoctor => d !== null)
    .filter((d) => !departmentSlug || d.department.slug === departmentSlug);
  return sortTr(list, (d) => `${d.lastName} ${d.firstName}`);
}

export function listInsurers(): PublicInsurer[] {
  return insurers;
}

export function getHospitalInfo(): PublicHospitalInfo {
  return {
    ...hospital,
    stats: { ...hospital.stats, polyclinics: departments.filter((d) => d.isPolyclinic).length },
  };
}
