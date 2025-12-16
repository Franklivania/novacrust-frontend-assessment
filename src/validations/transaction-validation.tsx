import { z } from "zod";

export const transactionValidation = z.object({
  to_pay: z.string().min(1, { message: "To pay is required" }),
  to_receive: z.string().min(1, { message: "To receive is required" }),
  pay_from: z.string().min(1, { message: "Pay from is required" }),
  pay_to: z.string().min(1, { message: "Pay to is required" }),
})

export type TransactionValidation = z.infer<typeof transactionValidation>;