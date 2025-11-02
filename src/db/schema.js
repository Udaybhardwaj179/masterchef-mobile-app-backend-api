import { pgTable, text, timestamp, serial, integer} from "drizzle-orm/pg-core";

export const favoriteTable  = pgTable("favorites", {
    id : serial("id").primaryKey(),
    userId : text("user_id").notNull(),
    recipeId : integer("item_id").notNull(),
    title : text("title").notNull(),
    image : text("image"),
    cookTime : text("cook_time"),
    servings: text("servings"),
    createdAt : timestamp("created_at").defaultNow().notNull(),
});