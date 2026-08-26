// ┌─────────────────────────────────────────────────────────────────────┐
// │  EDIT THIS FILE PER DASHBOARD — each project has its own users    │
// └─────────────────────────────────────────────────────────────────────┘

const CREDENTIALS = [
  {
    key: 'admin',
    label: 'Admin',
    email: 'admin@gmail.com',
    password: 'admin',
  },
];

// ┌── Build lookup maps — DO NOT EDIT BELOW ───────────────────────────┐

export const CRED_OPTIONS = CREDENTIALS.map((c) => ({
  value: c.key,
  label: c.label,
}));

export const CRED_MAP = Object.fromEntries(
  CREDENTIALS.map((c) => [c.key, { email: c.email, password: c.password }])
);
