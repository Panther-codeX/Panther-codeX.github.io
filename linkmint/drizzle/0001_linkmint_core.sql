CREATE TABLE `ad_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`owner_id` int NOT NULL,
	`enabled` boolean NOT NULL DEFAULT false,
	`countdown_seconds` int NOT NULL DEFAULT 5,
	`placement_html` text,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ad_settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `ad_settings_owner_id_unique` UNIQUE(`owner_id`)
);
--> statement-breakpoint
CREATE TABLE `click_events` (
	`id` bigint AUTO_INCREMENT NOT NULL,
	`link_id` int NOT NULL,
	`visitor_hash` varchar(64) NOT NULL,
	`device` varchar(32),
	`browser` varchar(64),
	`referrer` varchar(500),
	`country` varchar(2),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `click_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `short_links` (
	`id` int AUTO_INCREMENT NOT NULL,
	`owner_id` int NOT NULL,
	`code` varchar(32) NOT NULL,
	`destination` text NOT NULL,
	`title` varchar(200) NOT NULL,
	`description` varchar(500) NOT NULL,
	`image_url` text,
	`enabled` boolean NOT NULL DEFAULT true,
	`monetize` boolean NOT NULL DEFAULT true,
	`expires_at` timestamp,
	`click_limit` int,
	`clicks` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `short_links_id` PRIMARY KEY(`id`),
	CONSTRAINT `short_links_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
ALTER TABLE `ad_settings` ADD CONSTRAINT `ad_settings_owner_id_users_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `click_events` ADD CONSTRAINT `click_events_link_id_short_links_id_fk` FOREIGN KEY (`link_id`) REFERENCES `short_links`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `short_links` ADD CONSTRAINT `short_links_owner_id_users_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `click_events_link_created` ON `click_events` (`link_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `click_events_visitor_created` ON `click_events` (`visitor_hash`,`created_at`);--> statement-breakpoint
CREATE INDEX `short_links_owner_created` ON `short_links` (`owner_id`,`created_at`);