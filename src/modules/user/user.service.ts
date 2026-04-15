import { pool } from "../../config/db";





const getUser = async () => {
  const result = await pool.query(`SELECT id, name, email, phone, role FROM users`);

  return result;
}


const getSingleUser = async (id: string) => {
  const result = await pool.query(`SELECT id, name, email, phone, role FROM users WHERE id = $1 `, [id]);
  return result;
};



const updateUser = async (id: number, name: string, email: string, phone: string, role: string) => {
  const result = await pool.query(`UPDATE users SET name = $1, email = $2, phone = $3, role = $4 WHERE id = $5 RETURNING id, name, email, phone, role`, [name, email, phone, role, id]);
  
  if (result.rows.length === 0) {
    throw {
      status: 404,
      message: "User not found",
    };
  }

  return result.rows[0];
};
  


 export const deleteUser = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result;
}


export const userServices = {

  getUser,
  getSingleUser,
  updateUser,
  deleteUser
}