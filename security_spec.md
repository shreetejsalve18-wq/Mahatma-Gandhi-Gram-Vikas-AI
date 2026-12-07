# Firestore Security Specification — Mahatma Gandhi Gramvikas AI

## 1. Data Invariants
1. **Default Deny**: No unmatched path is readable or writable.
2. **PII Isolation**: Phone numbers and email addresses live exclusively in `/users/{userId}/private/info` and are readable only by the owning user or an admin. Public posts and complaints contain only `authorName`, `village`, `district`, and `state`.
3. **Identity Integrity**: Every user-authored document (`posts`, `comments`, `complaints`, `plant_chats`) must verify `authorUid == request.auth.uid` (or `userUid == request.auth.uid`) on creation and preserve immutability on update.
4. **Role Isolation**: Regular farmers cannot create `admins` documents, `announcements`, or `media`, and cannot modify complaint `status` once submitted (only admins can change `status` between `Pending`, `In Progress`, and `Resolved`).
5. **Temporal Integrity**: `createdAt` and `updatedAt` must match `request.time`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/posts/post1` (`request.auth == null`).
2. Unverified email write (`request.auth.token.email_verified == false`).
3. Identity spoofing: user A creating `/posts/post2` with `authorUid: "userB"`.
4. Shadow field injection: creating a post with extra key `isAdmin: true`.
5. Oversized ID poisoning: document ID longer than 128 chars or containing `../`.
6. Non-admin updating `/complaints/c1` `status` from `Pending` to `Resolved`.
7. Non-admin creating `/announcements/a1` or `/media/m1`.
8. Non-owner reading `/users/userB/private/info` (mobile number PII leak).
9. Non-owner reading or listing `/users/userB/plant_chats`.
10. Client-forged `createdAt` timestamp not equal to `request.time`.
11. Mutating immutable `authorUid` or `createdAt` during an update on `/posts/post1`.
12. Deleting another user's post or comment as a non-admin farmer.
