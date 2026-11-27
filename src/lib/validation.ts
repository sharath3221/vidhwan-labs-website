import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(100, { message: "Full name must not exceed 100 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please provide a valid email address." })
    .max(150, { message: "Email must not exceed 150 characters." }),
  phone: z
    .string()
    .trim()
    .max(25, { message: "Phone number is too long." })
    .regex(/^$|^[+0-9\s\-()]{7,25}$/, { message: "Please provide a valid phone number." })
    .optional(),
  organization: z
    .string()
    .trim()
    .max(120, { message: "Organization name must not exceed 120 characters." })
    .optional(),
  enquiryType: z.enum(
    ["AI Solutions", "Student Training", "HR Consulting", "Partnership", "Other"],
    { errorMap: () => ({ message: "Please select a valid enquiry category." }) }
  ),
  message: z
    .string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(2000, { message: "Message must not exceed 2,000 characters." }),
  botField: z.string().max(0, { message: "Spam check failed." }).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
