# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Default Deny**: All collections and subcollections not explicitly matched are denied for both reads and writes.
2. **PII Protection**: `/inquiries/{inquiryId}` contains sensitive user PII (`name`, `contact`, `situation`). Read (`get`, `list`), update, and delete operations are strictly restricted to verified administrators (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email in ['hello.partnerinthinking@gmail.com', 'wonyoung.park@gmail.com']`).
3. **Public Lead Submission Integrity**: Unauthenticated visitors may `create` an inquiry only if:
   - Document ID matches `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
   - Exact key allowlist (`hasAll` + `hasOnly` of the 9 schema keys).
   - `status` is strictly `'대기중'` on creation (prevents state shortcutting).
   - `createdAt == request.time` and `updatedAt == request.time` (strict server timestamp enforcement).
   - Every string field obeys exact length bounds and enum allowlists synchronized with `firebase-blueprint.json`.
4. **Admin Update Integrity**: Admins may only update `['status', 'updatedAt']` while keeping all immutable applicant fields (`name`, `contact`, `topic`, `situation`, `communicationMode`, `scheduleWindow`, `createdAt`) unchanged, with `updatedAt == request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)
1. **Unauthenticated `list` on `/inquiries`**: Denied (`isAdmin()` false).
2. **Unauthenticated `get` on `/inquiries/{id}`**: Denied (`isAdmin()` false).
3. **Non-admin verified Google user `list` on `/inquiries`**: Denied (email not in admin allowlist).
4. **Spoofed admin email with `email_verified: false`**: Denied (`email_verified == true` check fails).
5. **Shadow/Ghost Field on `create`** (e.g., adding `isAdmin: true` or `notes: "x"`): Denied (`hasOnly` check fails).
6. **State Shortcutting on `create`** (`status: "세션확정"` instead of `"대기중"`): Denied (`incoming().status == '대기중'` fails).
7. **Client-forged Timestamp on `create`** (`createdAt` != `request.time`): Denied.
8. **Resource Poisoning / Oversized Payload** (`situation` > 3000 chars or `name` > 80 chars): Denied.
9. **ID Poisoning on `create`** (`inquiryId` > 128 chars or containing invalid characters): Denied (`isValidId()` fails).
10. **Invalid Enum Injection** (`topic: "무단주제"` or `communicationMode: "방문"`): Denied.
11. **Admin Update Mutating Immutable Applicant Data** (changing `situation` or `createdAt` alongside `status`): Denied (`affectedKeys().hasOnly(['status', 'updatedAt'])` and immutability guards fail).
12. **Access to Unmatched Collection** (`/users/123` or `/admins/123`): Denied by catch-all `match /{document=**}`.
