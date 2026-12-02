import { Router } from 'express';
import { z } from 'zod';
import { AppError } from '../../middleware/errors';
import { getHospitalInfo, listDepartments, listDoctors, listInsurers } from './public.service';

const doctorQuery = z.object({
  department: z
    .string()
    .regex(/^[a-z0-9-]{1,40}$/)
    .optional(),
});

/** GET /api/v1/public/* — no login needed, cacheable for 5 minutes. */
export const publicRouter = Router();

publicRouter.use((_req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});

publicRouter.get('/departments', (_req, res) => {
  res.json({ data: listDepartments() });
});

publicRouter.get('/doctors', (req, res) => {
  const query = doctorQuery.safeParse(req.query);
  if (!query.success) throw new AppError(400, 'invalid_query', 'department must be a slug');
  res.json({ data: listDoctors(query.data.department) });
});

publicRouter.get('/insurers', (_req, res) => {
  res.json({ data: listInsurers() });
});

publicRouter.get('/hospital', (_req, res) => {
  res.json({ data: getHospitalInfo() });
});
