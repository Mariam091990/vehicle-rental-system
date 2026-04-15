import { createBooking } from "./booking.service";

import { Request, Response } from "express";

import { updateBookingStatus } from "../booking/booking.service";


export const createBookingController = async (req: Request, res: Response) => {

  try {
    const result = await createBooking(req.body, req.user!.id);
    console.log(result);
    res.status(201).json({
        success: true,

        message: "Booking created successfully",
        data: result    
    });
  } catch (error: any) {
    res.status(error.status || 500).json({ message: error.message });
  }
};  



export const updateBookingController = async (req: Request,res: Response,) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const user = (req as any).user;

    const result = await updateBookingStatus(bookingId, user);

    console.log(result);                                              

    res.json({
      success: true,
      message: result.message,
    });
  } catch (err) {
    const error = err as any;
    res.status(error.status || 500).json({
      success: false,
      message: error.message,
    }); 
  }
};