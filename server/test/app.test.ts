import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { isLocale, type PublicDepartment, type PublicDoctor } from '@medicare/shared';
import { createApp } from '../src/app';
import { loadEnv } from '../src/config/env';
import { createLogger } from '../src/lib/logger';

const env = loadEnv({ NODE_ENV: 'test', CLIENT_ORIGIN: 'http://localhost:5173' });
const app = createApp(env, createLogger('silent'));

describe('health and security headers', () => {
  it('answers the health check', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('sends hardening headers and hides the framework', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['content-security-policy']).toBeDefined();
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-request-id']).toMatch(/[0-9a-f-]{36}/);
  });

  it('allows CORS only for the client origin', async () => {
    const ok = await request(app).get('/api/v1/health').set('Origin', 'http://localhost:5173');
    expect(ok.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    const other = await request(app).get('/api/v1/health').set('Origin', 'https://evil.example');
    expect(other.headers['access-control-allow-origin']).not.toBe('https://evil.example');
  });

  it('returns JSON errors for unknown endpoints', async () => {
    const res = await request(app).get('/api/v1/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: 'not_found', message: 'No such endpoint' } });
  });
});

describe('public API', () => {
  it('lists the 10 departments with names in all three languages', async () => {
    const res = await request(app).get('/api/v1/public/departments');
    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toBe('public, max-age=300');
    const list = res.body.data as PublicDepartment[];
    expect(list).toHaveLength(10);
    expect(list.filter((d) => d.isPolyclinic)).toHaveLength(9);
    for (const d of list) {
      expect(d.name.tr && d.name.en && d.name.ar).toBeTruthy();
      expect(d.description.ar).toBeTruthy();
    }
    expect(list.find((d) => d.code === 'DAHILIYE')?.doctorCount).toBe(2);
    expect(list.find((d) => d.code === 'ACIL')?.doctorCount).toBe(0);
  });

  it('lists doctors in Turkish alphabetical order by surname', async () => {
    const res = await request(app).get('/api/v1/public/doctors');
    const list = res.body.data as PublicDoctor[];
    expect(list).toHaveLength(10);
    const surnames = list.map((d) => d.lastName);
    // Ç comes after C, Ö after O, Ş after S, Y last.
    expect(surnames.indexOf('Çelik')).toBeGreaterThan(surnames.indexOf('Arslan'));
    expect(surnames.indexOf('Öztürk')).toBeGreaterThan(surnames.indexOf('Kaya'));
    expect(surnames.at(-1)).toBe('Yıldırım');
    for (const d of list) expect(d.languages.every((l) => l === 'de' || isLocale(l))).toBe(true);
  });

  it('filters doctors by department and rejects malformed filters', async () => {
    const res = await request(app).get('/api/v1/public/doctors?department=dahiliye');
    expect((res.body.data as PublicDoctor[]).map((d) => d.lastName)).toEqual(['Erdem', 'Kaya']);
    const bad = await request(app).get('/api/v1/public/doctors?department=DROP%20TABLE');
    expect(bad.status).toBe(400);
    expect(bad.body.error.code).toBe('invalid_query');
  });

  it('returns insurers and hospital info with the polyclinic count', async () => {
    const insurers = await request(app).get('/api/v1/public/insurers');
    expect(insurers.body.data[0].code).toBe('SGK');
    const hospital = await request(app).get('/api/v1/public/hospital');
    expect(hospital.body.data.stats.polyclinics).toBe(9);
    expect(hospital.body.data.phones.emergency).toBe('112');
  });
});

describe('environment', () => {
  it('rejects invalid settings with a readable message', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow(/PORT/);
  });
});
