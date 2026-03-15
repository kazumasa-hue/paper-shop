DROP TABLE `companies`;--> statement-breakpoint
DROP TABLE `company_pricing`;--> statement-breakpoint
DROP TABLE `inventory`;--> statement-breakpoint
DROP TABLE `invoices`;--> statement-breakpoint
DROP TABLE `order_items`;--> statement-breakpoint
DROP TABLE `order_shipping`;--> statement-breakpoint
DROP TABLE `orders`;--> statement-breakpoint
DROP TABLE `payments`;--> statement-breakpoint
DROP TABLE `pricing_tiers`;--> statement-breakpoint
DROP TABLE `product_images`;--> statement-breakpoint
DROP TABLE `product_specs`;--> statement-breakpoint
DROP TABLE `products`;--> statement-breakpoint
DROP TABLE `quotation_custom_specs`;--> statement-breakpoint
DROP TABLE `quotation_items`;--> statement-breakpoint
DROP TABLE `quotations`;--> statement-breakpoint
DROP TABLE `sample_requests`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `companyId`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `department`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `position`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `isCompanyAdmin`;