import { Pool } from "pg"
import config from ".";

export const pool = new Pool({
    connectionString: `${config.connection_str}`,
    ssl: { rejectUnauthorized: false },
})

const initBD = async () => {

    try {

        await pool.query(`
    
    CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
   phone VARCHAR(15),
  role TEXT DEFAULT 'customer'
);
    
    `);


        await pool.query(`
         
CREATE TABLE IF NOT EXISTS vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_name TEXT NOT NULL,
  type TEXT CHECK (type IN ('car','bike','van','SUV')),
  registration_number TEXT UNIQUE NOT NULL,
  daily_rent_price NUMERIC NOT NULL CHECK (daily_rent_price > 0),
  availability_status TEXT DEFAULT 'available'
);



        `);

        await pool.query(`
            
CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES users(id),
  vehicle_id INT REFERENCES vehicles(id),
  rent_start_date DATE NOT NULL,
  rent_end_date DATE NOT NULL,
  total_price NUMERIC NOT NULL,
  status TEXT DEFAULT 'active'
);

            `);

        console.log("✅ Tables created successfully");



    } catch (error: any) {
        console.error("❌ DB Error:", error);
    }



};


export default initBD;


