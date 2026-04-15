import { Router } from "express";   
const router = Router();
    
import { createBookingController, updateBookingController } from "./booking.controller"; 
import { auth } from "../../middleware/auth";


router.post("/" , auth("customer", "admin"), createBookingController) ;  

router.put("/:bookingId",auth("customer", "admin"),updateBookingController);

export const bookingRoutes = router;