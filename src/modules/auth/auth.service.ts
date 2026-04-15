import { pool } from "../../config/db";
import { hashPassword, comparePassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";

export const registerUser = async (data: any) => {
  const hashed = await hashPassword(data.password);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [data.name, data.email.toLowerCase(), hashed, data.phone, data.role]
  );

  return result.rows[0];
};

export const loginUser = async (email: string, password: string) => {
  const user = await pool.query(
    `SELECT * FROM users WHERE email=$1`, [email.toLowerCase()]
  );

  if (!user.rows.length) throw new Error("User not found");


  const userData = user.rows[0];
  const isMatch = await comparePassword(password, userData.password);

  if (!isMatch) throw new Error("Wrong password");
  const { password: _, ...safeUser } = userData;

  return { token: generateToken({
    name: userData.name,
    email: userData.email,
    id: userData.id,
    role: userData.role,
  }),userData: safeUser };
};