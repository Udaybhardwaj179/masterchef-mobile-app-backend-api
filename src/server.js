import express from 'express';
import 'dotenv/config';
import { ENV } from './config/env.js';
import morgan from 'morgan';
import  { db } from './config/db.js';
import { and, eq } from "drizzle-orm";
import { favoriteTable } from './db/schema.js';
import { parse } from 'dotenv';
import job from './config/cron.js';
const app = express();
const PORT = ENV.PORT || 8000;
if(ENV.NODE_ENV==="production") job.start();
// Middleware
app.use(morgan('dev'));
app.use(express.json()); // Add body-parser middleware
app.delete("/api/delete/:userId/:recipeId", async (req, res)=>{
  try{
    const {userId, recipeId} = req.params;
    const result = await db.delete(favoriteTable).where(
      and(eq(favoriteTable.userId, userId), eq(favoriteTable.recipeId, parseInt(recipeId)))
    ).returning();
    res.status(200).json({message : "Data deleted successfully", data : result}); 
  }
  catch(error){
    console.error("Error deleting data:", error);
  }
})
app.post("/api/data", async (req, res)=>{
  try {
    const {userId, title, recipeId, image, cookTime, servings} = req.body;
    if(!userId || !title || !recipeId){
      return res.status(400).json({message : "Missing required fields"});
    } 
    const result = await db.insert(favoriteTable).values({
      userId,
      title,
      recipeId,
      image,
      cookTime,
      servings
    }).returning();
    res.status(201).json({message : "Data inserted successfully", data : result
    })
  } catch (error) {
    console.error("Error inserting data:", error);
  }

})
app.get("/health", (req, res)=>{
  res.status(200).send("Server is  healthy");
});
app.get("/api/favourites/:userId", async (req, res)=>{
  try {
    const {userId} = req.params;
    const result = await db.select().from(favoriteTable).where(eq(favoriteTable.userId, userId));
    res.status(200).json({data : result});
  }
  catch (error) {
    console.error("Error fetching data:", error);
  }
})
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 
