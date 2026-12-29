import { pgTable, timestamp, unique, uuid, varchar } from 'drizzle-orm/pg-core'

export const users = pgTable(
  'users',
  {
    id: uuid().primaryKey().defaultRandom(),
    // 254 é o tamanho máximo de um endereço de e-mail válido.
    email: varchar({ length: 254 }).notNull(),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique('uq_users_email').on(table.email)],
)
