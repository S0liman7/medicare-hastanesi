/**
 * Roles and permissions (RBAC). Permissions are plain strings, so a new role
 * (for example a lab technician) is one more entry in ROLE_PERMISSIONS.
 * The server enforces these; the client only uses them to hide what can't be used.
 */
export const ROLES = ['PATIENT', 'DOCTOR', 'RECEPTIONIST', 'ADMIN'] as const;
export type Role = (typeof ROLES)[number];

export const PERMISSIONS = [
  'appointment:book:self',
  'appointment:book:any',
  'appointment:cancel:self',
  'appointment:cancel:any',
  'appointment:checkin',
  'patient:read:self',
  'patient:read:any',
  'patient:register',
  'record:read:own-patients',
  'record:write',
  'prescription:write',
  'lab:order',
  'lab:result:write',
  'pharmacy:stock:write',
  'bed:manage',
  'billing:read:self',
  'billing:write',
  'insurance:check',
  'staff:manage',
  'department:manage',
  'analytics:read',
  'audit:read',
  'settings:write',
  'assistant:chat',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  PATIENT: [
    'appointment:book:self',
    'appointment:cancel:self',
    'patient:read:self',
    'billing:read:self',
    'assistant:chat',
  ],
  DOCTOR: [
    'patient:read:any',
    'record:read:own-patients',
    'record:write',
    'prescription:write',
    'lab:order',
    'lab:result:write',
  ],
  RECEPTIONIST: [
    'appointment:book:any',
    'appointment:cancel:any',
    'appointment:checkin',
    'patient:read:any',
    'patient:register',
    'insurance:check',
    'billing:write',
    'bed:manage',
  ],
  ADMIN: [
    'patient:read:any',
    'lab:result:write',
    'pharmacy:stock:write',
    'bed:manage',
    'billing:write',
    'staff:manage',
    'department:manage',
    'analytics:read',
    'audit:read',
    'settings:write',
  ],
};

export function can(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
