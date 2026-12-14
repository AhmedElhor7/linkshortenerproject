import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  check,
  index,
  inet,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core'

export const linksTable = pgTable('links', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  shortCode: varchar('short_code', { length: 64 }).notNull().unique(),
  destinationUrl: text('destination_url').notNull(),
  title: varchar({ length: 255 }),
  userId: text('user_id'),
  isEnabled: boolean('is_enabled').notNull().default(true),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => [
  check('links_short_code_format', sql`${table.shortCode} ~ '^[A-Za-z0-9_-]{1,64}$'`),
  index('links_user_id_idx').on(table.userId),
])

export const linkClicksTable = pgTable('link_clicks', {
  id: bigint({ mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  linkId: integer('link_id').notNull().references(() => linksTable.id, { onDelete: 'cascade' }),
  clickedAt: timestamp('clicked_at', { withTimezone: true }).notNull().defaultNow(),
  referrer: text(),
  countryCode: varchar('country_code', { length: 2 }),
  device: varchar({ length: 64 }),
  browser: varchar({ length: 64 }),
  ipAddress: inet('ip_address'),
  userAgent: text('user_agent'),
}, (table) => [
  index('link_clicks_link_id_clicked_at_idx').on(table.linkId, table.clickedAt),
])
