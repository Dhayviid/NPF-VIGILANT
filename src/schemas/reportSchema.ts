import { z } from 'zod'

export const reportSchema = z.object({
  reporterFirstName: z.string().trim().min(1, 'Enter your first name'),
  reporterLastName: z.string().trim().min(1, 'Enter your last name'),
  reporterPhone: z.string().trim().min(1, 'Enter your phone number'),
  relationship: z.string().trim().min(1, 'Enter your relationship with the victim'),
  victimFirstName: z.string().trim().min(1, "Enter the victim's first name"),
  victimLastName: z.string().trim().min(1, "Enter the victim's last name"),
  victimPhone: z.string().trim().min(1, "Enter the victim's phone number"),
  victimEmail: z.email("Enter a valid email address"),
  accountType: z.string().trim().min(1, "Enter the victim's account type"),
  victimBank: z.string().trim().min(1, "Enter the victim's bank name"),
  fraudType: z.string().trim().min(1, 'Enter the type of fraud'),
  location: z.string().optional(),
  bankName: z.string().trim().min(1, 'Enter the bank name'),
  accountNumber: z.string().trim().min(1, 'Enter the account number'),
  transactionReference: z.string().optional(),
  note: z.string().optional(),
})

export type ReportFormValues = z.infer<typeof reportSchema>
