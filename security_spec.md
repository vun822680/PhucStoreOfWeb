# Security Spec — PhucStoreOfWeb

## 1. Data Invariants
- Every `/users/{userId}` document is private PII owned strictly by the authenticated user whose `request.auth.uid == userId`.
- Writes to `/users/{userId}` require `request.auth.token.email_verified == true`.
- `uid` must match both path `userId` and `request.auth.uid`, and cannot change on update.
- `createdAt` must equal `request.time` on create and remain immutable on update.
- `updatedAt` must equal `request.time` on both create and update.
- `favoriteAppIds` is strictly bounded to at most 20 items (`size() <= 20`), with first element validated as a string when non-empty.
- Collection-level `list` queries on `/users` are strictly denied to prevent user enumeration or PII scraping.
- No shadow/extra fields are permitted (`hasOnly` on create and `affectedKeys().hasOnly` on update).

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated read of `/users/alice` -> Denied (`request.auth != null`).
2. Cross-user read: Bob reads `/users/alice` -> Denied (`uid == userId`).
3. Cross-user list query: `getDocs(collection(db, 'users'))` -> Denied (`allow list: if false`).
4. Unverified email write: Alice (`email_verified: false`) creates `/users/alice` -> Denied.
5. Identity spoofing: Bob creates `/users/bob` with `{ uid: 'alice' }` -> Denied.
6. Shadow field injection on create: Alice adds `{ role: 'admin' }` -> Denied (`hasOnly`).
7. Shadow field injection on update: Alice updates `{ isAdmin: true }` -> Denied (`affectedKeys().hasOnly`).
8. Invalid path ID: Write to `/users/bad$id!` -> Denied (`isValidId`).
9. Oversized `displayName` (100 chars > 80) -> Denied.
10. Unbounded `favoriteAppIds` (21 elements > 20) -> Denied.
11. Mutating immortal `createdAt` or `uid` on update -> Denied.
12. Client-forged `updatedAt` timestamp (not `request.time`) -> Denied.
