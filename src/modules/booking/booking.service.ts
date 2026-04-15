import { pool } from "../../config/db";


export const createBooking = async (data: any, userId: number) => {

    const vehicle = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [data.vehicle_id]);

    // ✅ FIX 1: check vehicle exists
    if (vehicle.rows.length === 0) {
        throw {
            status: 404,
            message: "Vehicle not found",
        };
    }

    // now safe ✅ to check availability

    if (vehicle.rows[0].availability_status !== 'available') {
        throw {
            status: 404,
            message: "Vehicle not available for booking",
        };
    }
    console.log(vehicle.rows);
    const totalPrice = vehicle.rows[0].daily_rent_price * ((new Date(data.rent_end_date).getTime() - new Date(data.rent_start_date).getTime()) / (1000 * 3600 * 24));

    console.log(totalPrice);
    const booking = await pool.query(
        `INSERT INTO bookings   
     (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
        [userId, data.vehicle_id, data.rent_start_date, data.rent_end_date, totalPrice]
    );
    console.log(booking);


    const result = await pool.query(
        `SELECT b.*, v.daily_rent_price
   FROM bookings b
   JOIN vehicles v ON b.vehicle_id = v.id
   WHERE b.id = $1`,
        [booking.rows[0].id]
    );

    console.log(result);

    

// await pool.query(`UPDATE vehicles SET availability_status = 'rented' WHERE id = $1`, [data.vehicle_id]);


return result.rows[0];
};




// 🔁 UPDATE BOOKING (Cancel / Return)
export const updateBookingStatus = async (bookingId: number, user: any) =>

   {
  const bookingRes = await pool.query(
    `SELECT * FROM bookings WHERE id = $1`,
    [bookingId]
  );

  if (bookingRes.rows.length === 0) {
    throw { status: 404, message: "Booking not found" };
  }

 const booking = bookingRes.rows[0];
console.log(booking);
  // ===========================
  // 👤 CUSTOMER: Cancel booking
  // ===========================
  if (user.role === "customer") {
    const startDate = new Date(booking.rent_start_date);
    const now = new Date();

    if (now >= startDate) {
      throw {
        status: 400,
        message: "Cannot cancel after booking start date",
      };
    }

    await pool.query(
      `UPDATE bookings SET status = 'cancelled' WHERE id = $1`,
      [bookingId]
    );

    // make vehicle available again
    await pool.query(
      `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
      [booking.vehicle_id]
    );

    return { message: "Booking cancelled successfully" };
  }

  // ===========================
  // 👨‍💼 ADMIN: Mark as returned
  // ===========================
  if (user.role === "admin") {
    await pool.query(
      `UPDATE bookings SET status = 'returned' WHERE id = $1`,
      [bookingId]
    );

    await pool.query(
      `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
      [booking.vehicle_id]
    );

    return { message: "Vehicle returned successfully" };
  }

  throw { status: 403, message: "Unauthorized role" };
};