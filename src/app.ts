import express, { Request, Response } from "express";

import initBD from "./config/db";
import { authRoutes } from "./modules/auth/auth.routes";
import { userRoutes } from "./modules/user/user.routes";
import vehicleRoutes from "./modules/vehicle/vehicle.routes";
import { bookingRoutes } from "./modules/booking/booking.routes";



const app = express()


// parser
app.use(express.json());

initBD();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello next level developers!')
})


// user routes

app.use("/api/v1/users", userRoutes);

// vehicle routes

app.use("/api/v1/vehicles", vehicleRoutes);


// booking routes
app.use("/api/v1/bookings", bookingRoutes);

// auth routes

app.use("/api/v1/auth", authRoutes);

// 404 route
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path
    });
});


export default app;


