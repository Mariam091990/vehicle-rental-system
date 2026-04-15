import { pool } from "../../config/db";

export const createVehicle = async (data: any) => {
    const result = await pool.query(
        `INSERT INTO vehicles 
     (vehicle_name, type, registration_number, daily_rent_price,availability_status)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
        [data.vehicle_name, data.type, data.registration_number, data.daily_rent_price, data.availability_status]
    );
    console.log(result);

    return result;
};



export const getVehicles = async () => {
    const result = await pool.query(`SELECT * FROM vehicles`);
    console.log(result);
    return result;
};




export const getSingleVehicle = async (id: string) => {
    const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);

    if (result.rows.length === 0) {
        throw {
           status: 404,
           
            message: "Vehicle not found",
        };
    }

   
    console.log(result);
    return result.rows[0];  ;
};

//  export const returnVehicle = async (bookingId: number) => {
//   const booking = await pool.query(
//     `SELECT * FROM bookings WHERE id=$1`,
//     [bookingId]
//   );

//   await pool.query(
//     `UPDATE bookings SET status='returned' WHERE id=$1`,
//     [bookingId]
//   );

//   await pool.query(
//     `UPDATE vehicles SET availability_status='available' WHERE id=$1`,
//     [booking.rows[0].vehicle_id]
//   );
// };




export const updateVehicle = async (vehicleId: number, data: any) => {
  const result = await pool.query(
    `UPDATE vehicles
     SET 
       vehicle_name = $1,
       type = $2,
       registration_number = $3,
       daily_rent_price = $4,
       availability_status = $5
     WHERE id = $6
     RETURNING *`,
    [
      data.vehicle_name,
      data.type,
      data.registration_number,
      data.daily_rent_price,
      data.availability_status,
      vehicleId,
    ]
  );

  return result.rows[0];
};


 export const deleteVehicle = async (vehicleId: number) => {
  // check  bookings
  const booking = await pool.query(
    `SELECT * FROM bookings WHERE vehicle_id = $1`,
    [vehicleId]
  );

  if (booking.rows.length > 0) {
    throw {
      status: 400,
      message: "Cannot delete vehicle with active bookings",
    };
  }

  await pool.query(`DELETE FROM vehicles WHERE id = $1`, [vehicleId]);
};



export const vehicleService = {

    createVehicle, getVehicles, getSingleVehicle, updateVehicle , deleteVehicle        
}