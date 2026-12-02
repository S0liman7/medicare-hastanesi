import { useQuery } from '@tanstack/react-query';
import type {
  ApiItem,
  ApiList,
  PublicDepartment,
  PublicDoctor,
  PublicHospitalInfo,
  PublicInsurer,
} from '@medicare/shared';
import { apiGet } from './api';

/** Public website data. Cached for 5 minutes, matching the server's Cache-Control. */
const FIVE_MINUTES = 5 * 60_000;

export function useDepartments() {
  return useQuery({
    queryKey: ['public', 'departments'],
    queryFn: ({ signal }) =>
      apiGet<ApiList<PublicDepartment>>('/public/departments', signal).then((r) => r.data),
    staleTime: FIVE_MINUTES,
  });
}

export function useDoctors() {
  return useQuery({
    queryKey: ['public', 'doctors'],
    queryFn: ({ signal }) =>
      apiGet<ApiList<PublicDoctor>>('/public/doctors', signal).then((r) => r.data),
    staleTime: FIVE_MINUTES,
  });
}

export function useInsurers() {
  return useQuery({
    queryKey: ['public', 'insurers'],
    queryFn: ({ signal }) =>
      apiGet<ApiList<PublicInsurer>>('/public/insurers', signal).then((r) => r.data),
    staleTime: FIVE_MINUTES,
  });
}

export function useHospital() {
  return useQuery({
    queryKey: ['public', 'hospital'],
    queryFn: ({ signal }) =>
      apiGet<ApiItem<PublicHospitalInfo>>('/public/hospital', signal).then((r) => r.data),
    staleTime: FIVE_MINUTES,
  });
}
