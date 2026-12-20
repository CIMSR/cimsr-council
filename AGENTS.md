# Architecture
- Use TanStack Start file routes with shared institutional navigation in the root; preserves SSR and route-specific metadata.
- Use Lovable Cloud for accounts, private applications and scheduling, with protected user_roles; never infer administrator access from user-editable fields.
- Keep validation schemas in src/lib and authenticated writes in *.functions.ts; database triggers enforce Canadian eligibility and approval boundaries independently.
- Never enable agreement execution until an approved legal agreement is supplied; the initial agreement is explicitly a draft for review.
