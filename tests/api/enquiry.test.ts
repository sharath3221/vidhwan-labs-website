import { enquirySchema } from "../../src/lib/validation.ts";

console.log("=== Running Enquiry API & Validation Tests ===");

// 1. Valid Payload Test
const validPayload = {
  fullName: "Prof. Rajesh Varma",
  email: "rajesh.varma@institution.edu",
  phone: "+91 98765 12345",
  organization: "National Institute of Engineering",
  enquiryType: "Student Training" as const,
  message: "Requesting a campus hackathon and placement preparation bootcamp for our final-year batch.",
};
const resValid = enquirySchema.safeParse(validPayload);
if (!resValid.success) {
  console.error("Test 1 Failed:", resValid.error);
  process.exit(1);
}
console.log("✓ Test 1: Valid enquiry schema accepted");

// 2. Invalid Email Rejection
const invalidEmailPayload = { ...validPayload, email: "not-an-email" };
const resInvalidEmail = enquirySchema.safeParse(invalidEmailPayload);
if (resInvalidEmail.success) {
  console.error("Test 2 Failed: Accepted invalid email");
  process.exit(1);
}
console.log("✓ Test 2: Invalid email format correctly rejected");

// 3. Short Message Rejection
const shortMsgPayload = { ...validPayload, message: "Hello" };
const resShortMsg = enquirySchema.safeParse(shortMsgPayload);
if (resShortMsg.success) {
  console.error("Test 3 Failed: Accepted short message");
  process.exit(1);
}
console.log("✓ Test 3: Message under 10 chars correctly rejected");

// 4. Honeypot BotField Trap
const honeypotPayload = { ...validPayload, botField: "automated-bot-text" };
const resHoneypot = enquirySchema.safeParse(honeypotPayload);
if (resHoneypot.success) {
  console.error("Test 4 Failed: Honeypot failed to reject bot");
  process.exit(1);
}
console.log("✓ Test 4: Honeypot correctly trapped spam bot submission");

console.log("=== All Enquiry API Tests Passed Successfully ===");
