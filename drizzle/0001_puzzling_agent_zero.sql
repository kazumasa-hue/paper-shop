CREATE TABLE `companies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`industry` varchar(100),
	`registrationNumber` varchar(50),
	`address` text,
	`phone` varchar(20),
	`website` varchar(255),
	`status` enum('pending','approved','rejected','suspended') DEFAULT 'pending',
	`pricingTierId` int,
	`approvedAt` timestamp,
	`approvedBy` int,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `companies_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `company_pricing` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`productId` int NOT NULL,
	`customPrice` decimal(15,2),
	`minOrderQuantity` int,
	`validFrom` date,
	`validUntil` date,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `company_pricing_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productId` int NOT NULL,
	`quantity` int DEFAULT 0,
	`warehouseLocation` varchar(100),
	`lastUpdated` timestamp DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `inventory_id` PRIMARY KEY(`id`),
	CONSTRAINT `inventory_productId_unique` UNIQUE(`productId`)
);
--> statement-breakpoint
CREATE TABLE `invoices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`invoiceNumber` varchar(50) NOT NULL,
	`invoiceDate` date,
	`dueDate` date,
	`subtotal` decimal(15,2) DEFAULT '0',
	`tax` decimal(15,2) DEFAULT '0',
	`total` decimal(15,2) DEFAULT '0',
	`pdfUrl` text,
	`status` enum('draft','issued','paid','overdue','cancelled') DEFAULT 'draft',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `invoices_id` PRIMARY KEY(`id`),
	CONSTRAINT `invoices_invoiceNumber_unique` UNIQUE(`invoiceNumber`)
);
--> statement-breakpoint
CREATE TABLE `order_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`productId` int NOT NULL,
	`quantity` int NOT NULL,
	`quantityUnit` enum('連','包','パレット','枚') DEFAULT '連',
	`unitPrice` decimal(15,2) NOT NULL,
	`lineTotal` decimal(15,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `order_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `order_shipping` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`shippingMethod` enum('standard','pallet','unick_truck') DEFAULT 'standard',
	`preferredShippingDate` date,
	`deliveryAddress` text,
	`recipientName` varchar(255),
	`recipientPhone` varchar(20),
	`trackingNumber` varchar(100),
	`estimatedDeliveryDate` date,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `order_shipping_id` PRIMARY KEY(`id`),
	CONSTRAINT `order_shipping_orderId_unique` UNIQUE(`orderId`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`orderNumber` varchar(50) NOT NULL,
	`quotationId` int,
	`status` enum('pending','confirmed','processing','shipped','delivered','cancelled') DEFAULT 'pending',
	`subtotal` decimal(15,2) DEFAULT '0',
	`tax` decimal(15,2) DEFAULT '0',
	`total` decimal(15,2) DEFAULT '0',
	`shippingCost` decimal(15,2) DEFAULT '0',
	`paymentMethod` enum('invoice','bank_transfer','credit_card'),
	`paymentStatus` enum('pending','paid','overdue','cancelled') DEFAULT 'pending',
	`notes` text,
	`confirmedAt` timestamp,
	`shippedAt` timestamp,
	`deliveredAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_orderNumber_unique` UNIQUE(`orderNumber`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`method` enum('invoice','bank_transfer','credit_card') NOT NULL,
	`amount` decimal(15,2) NOT NULL,
	`status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
	`transactionId` varchar(100),
	`dueDate` date,
	`paidAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pricing_tiers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`discountRate` decimal(5,2) DEFAULT '0',
	`minAnnualVolume` decimal(15,2) DEFAULT '0',
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `pricing_tiers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `product_images` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productId` int NOT NULL,
	`imageUrl` text NOT NULL,
	`displayOrder` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `product_images_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `product_specs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productId` int NOT NULL,
	`basisWeight` decimal(8,2),
	`connectingWeight46` decimal(8,2),
	`connectingWeightKiku` decimal(8,2),
	`connectingWeightA` decimal(8,2),
	`thickness` decimal(8,2),
	`standardSize` varchar(100),
	`flowDirection` enum('T','Y'),
	`packagingUnit` int,
	`surfaceFinish` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `product_specs_id` PRIMARY KEY(`id`),
	CONSTRAINT `product_specs_productId_unique` UNIQUE(`productId`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`sku` varchar(50) NOT NULL,
	`description` text,
	`basePrice` decimal(15,2) NOT NULL,
	`category` varchar(100),
	`usage` varchar(100),
	`color` varchar(100),
	`texture` varchar(100),
	`environmentalCertification` varchar(100),
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_sku_unique` UNIQUE(`sku`)
);
--> statement-breakpoint
CREATE TABLE `quotation_custom_specs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quotationId` int NOT NULL,
	`quotationItemId` int,
	`specType` varchar(100),
	`specValue` text,
	`additionalCost` decimal(15,2) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quotation_custom_specs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quotation_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quotationId` int NOT NULL,
	`productId` int NOT NULL,
	`quantity` int NOT NULL,
	`quantityUnit` enum('連','包','パレット','枚') DEFAULT '連',
	`unitPrice` decimal(15,2) NOT NULL,
	`lineTotal` decimal(15,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quotation_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quotations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`quotationNumber` varchar(50) NOT NULL,
	`status` enum('draft','submitted','quoted','accepted','rejected','expired') DEFAULT 'draft',
	`subtotal` decimal(15,2) DEFAULT '0',
	`tax` decimal(15,2) DEFAULT '0',
	`total` decimal(15,2) DEFAULT '0',
	`shippingCost` decimal(15,2) DEFAULT '0',
	`notes` text,
	`validUntil` date,
	`submittedAt` timestamp,
	`quotedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quotations_id` PRIMARY KEY(`id`),
	CONSTRAINT `quotations_quotationNumber_unique` UNIQUE(`quotationNumber`)
);
--> statement-breakpoint
CREATE TABLE `sample_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`productId` int NOT NULL,
	`sampleType` enum('free','paid') DEFAULT 'free',
	`quantity` int DEFAULT 1,
	`status` enum('pending','approved','shipped','delivered','rejected') DEFAULT 'pending',
	`shippingAddress` text,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sample_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `companyId` int;--> statement-breakpoint
ALTER TABLE `users` ADD `department` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `position` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `isCompanyAdmin` boolean DEFAULT false;