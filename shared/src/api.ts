import type { LocalizedText } from './locale';

/**
 * Response shapes of the public API (/api/v1/public/*), shared so the client
 * and server cannot drift apart. Names mirror the Prisma enums.
 */
export const DOCTOR_TITLES = ['DR', 'OP_DR', 'UZM_DR', 'DOC_DR', 'PROF_DR'] as const;
export type DoctorTitle = (typeof DOCTOR_TITLES)[number];

export const COVERAGE_TYPES = ['SGK', 'PRIVATE_INSURANCE', 'SUPPLEMENTARY', 'SELF_PAY'] as const;
export type CoverageType = (typeof COVERAGE_TYPES)[number];

export interface PublicDepartment {
  code: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  /** lucide icon name, e.g. "heart-pulse" */
  icon: string;
  isPolyclinic: boolean;
  isEmergency: boolean;
  location: LocalizedText;
  doctorCount: number;
}

export interface PublicDoctor {
  id: string;
  title: DoctorTitle;
  firstName: string;
  lastName: string;
  department: Pick<PublicDepartment, 'code' | 'slug' | 'name' | 'icon'>;
  specialty: LocalizedText;
  languages: string[];
  experienceYears: number;
}

export interface PublicInsurer {
  code: string;
  name: string;
  type: CoverageType;
  /** Two letters and a colour for the generated monogram logo. */
  monogram: string;
  color: string;
}

export interface PublicHospitalInfo {
  name: string;
  address: { line: string; district: string; province: string; postalCode: string };
  coordinates: { lat: number; lng: number };
  phones: { callCenter: string; emergency: string };
  email: string;
  hours: { outpatient: LocalizedText; saturday: LocalizedText; emergency: LocalizedText };
  visitingHours: LocalizedText;
  parking: LocalizedText;
  transport: LocalizedText[];
  stats: { foundedYear: number; beds: number; annualVisits: number; polyclinics: number };
}

export interface ApiList<T> {
  data: T[];
}

export interface ApiItem<T> {
  data: T;
}

export interface ApiError {
  error: { code: string; message: string };
}
