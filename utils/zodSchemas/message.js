import * as z from "zod";

const messageSchema = {
  receiverId: z.uuidv4(),
  senderName: z
    .string()
    .trim()
    .min(1, "senderName should be at least 1 character long"),
  message: z.string().trim().min(1),
};

const querySchema = {
  receiverId: z.uuidv4(),
  limit: z.coerce.number().min(5).max(10).default(10),
  cursor: z.uuidv7().nullable().default(null),
};

export { messageSchema, querySchema };
