# Architecture
- Use TanStack Start file routes with shared institutional navigation in the root; preserves SSR and route-specific metadata.
- Use Lovable Cloud for accounts, private applications and scheduling, with protected user_roles; never infer administrator access from user-editable fields.
- Keep validation schemas in src/lib and authenticated writes in *.functions.ts; database triggers enforce Canadian eligibility and approval boundaries independently.
- Agreement signatures use immutable acceptance and countersignature records with database-enforced ownership, approval and document version; distinguishes volunteer consent from President / Secretariat execution.
