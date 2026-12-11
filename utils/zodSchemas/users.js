import * as z from "zod";

const queryToFindUsers = {
  userToFind: z.string().trim().default(""),
  username: z.string().trim(),
  cursor: z.uuidv7().nullable().default(null),
  limit: z.coerce.number().int().min(5).max(10).default(10),
};

export default queryToFindUsers;
