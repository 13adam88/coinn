import { pgTable, text, timestamp, uuid, boolean, integer } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  walletAddress: text('wallet_address').primaryKey(),
  stripeCustomerId: text('stripe_customer_id'),
  isPro: boolean('is_pro').default(false).notNull(),
  planTier: text('plan_tier').default('free').notNull(), // 'free' | 'starter' | 'business' | 'vip'
  transferCount: integer('transfer_count').default(0).notNull(),
  lastTransferMonth: timestamp('last_transfer_month').defaultNow().notNull(),
});

export const deposits = pgTable('deposits', {
  id: uuid('id').primaryKey().defaultRandom(),
  userWallet: text('user_wallet').notNull(),
  targetAddress: text('target_address').notNull(),
  exchange: text('exchange').notNull(),
  amount: text('amount').notNull(),
  asset: text('asset').notNull(),
  chainId: text('chain_id').notNull(),
  txHash: text('tx_hash').notNull().unique(),
  status: text('status').notNull(), // 'PENDING', 'CONFIRMED', 'FAILED'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
