// Same caps as functions/src/support/validateContact.ts. Kept free of any
// Firebase import so the contact form can read them without loading the SDK.
export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  subject: 200,
  message: 5000,
  userAgent: 512,
} as const;
