/**
 * Security Rule Verification Harness for Mahatma Gandhi Gramvikas AI
 * Verifies the "Dirty Dozen" invariants against the Firestore rules logic.
 */

export interface DirtyDozenCheck {
  id: number;
  name: string;
  targetPath: string;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_SPECS: DirtyDozenCheck[] = [
  {
    id: 1,
    name: 'Unauthenticated post creation',
    targetPath: '/posts/post1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerified() requires request.auth != null',
  },
  {
    id: 2,
    name: 'Unverified email write',
    targetPath: '/posts/post1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerified() requires request.auth.token.email_verified == true',
  },
  {
    id: 3,
    name: 'Identity spoofing in post creation',
    targetPath: '/posts/post2',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().authorUid == request.auth.uid',
  },
  {
    id: 4,
    name: 'Shadow field injection (isAdmin)',
    targetPath: '/posts/post3',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidPost() enforces data.keys().hasOnly(...)',
  },
  {
    id: 5,
    name: 'Oversized or invalid document ID poisoning',
    targetPath: '/posts/..%2Fadmin',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(postId) enforces ^[a-zA-Z0-9_\\-]+$ and <= 128 chars',
  },
  {
    id: 6,
    name: 'Non-admin changing complaint status to Resolved',
    targetPath: '/complaints/c1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Farmer update requires incoming().status == existing().status',
  },
  {
    id: 7,
    name: 'Non-admin creating announcement or farming media',
    targetPath: '/announcements/a1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() required on /announcements and /media writes',
  },
  {
    id: 8,
    name: 'Non-owner reading another farmer private PII (mobile)',
    targetPath: '/users/farmerB/private/info',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isOwner(userId) || isAdmin()',
  },
  {
    id: 9,
    name: 'Non-owner reading another farmer Plant Doctor chat history',
    targetPath: '/users/farmerB/plant_chats/m1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isOwner(userId) || isAdmin()',
  },
  {
    id: 10,
    name: 'Client-forged createdAt timestamp',
    targetPath: '/complaints/c2',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time',
  },
  {
    id: 11,
    name: 'Mutating immutable authorUid on update',
    targetPath: '/posts/post1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().authorUid == existing().authorUid',
  },
  {
    id: 12,
    name: 'Deleting another farmer post as non-admin',
    targetPath: '/posts/post1',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'existing().authorUid == request.auth.uid || isAdmin()',
  },
];
