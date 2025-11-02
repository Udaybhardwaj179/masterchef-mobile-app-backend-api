import {drizzle} from 'drizzle-orm/neon-http';
import {neon} from '@neondatabase/serverless';
import { ENV } from '../config/env.js';
import * as schema from '../db/schema.js';  

const sql = neon(ENV.DATABASE_URL);
export const db = drizzle(sql, { schema });

// what we are doing here is connecting to the database using the connection string from environment variables and setting up Drizzle ORM with the defined schema.
// This allows us to interact with the database using Drizzle ORM's methods and our defined tables.
// The db object can now be imported and used in other parts of the application to perform database operations.
// BASICALLY WE ARE PUTTING OUR DEFINED SCHEMA INTO NEON DATABASE USING DRIZZLE ORM