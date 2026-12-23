# Architecture
- Use TanStack Start file routes with shared institutional navigation in the root; preserves SSR and route-specific metadata.
- Use Lovable Cloud for accounts, private applications and scheduling, with protected user_roles; never infer administrator access from user-editable fields.
- Keep validation schemas in src/lib and authenticated writes in *.functions.ts; database triggers enforce Canadian eligibility and approval boundaries independently.
- Agreement signatures use immutable acceptance and countersignature records with database-enforced ownership, approval and document version; distinguishes volunteer consent from President / Secretariat execution.
- Import the user-requested brand JPEGs as static ES assets for portable hosting; no CDN pointer dependencies for these two images.
- Keep volunteer operations in volunteer.functions.ts with administrator RLS and database-enforced execution/confirmation gates; browser state never confers administrative access.
