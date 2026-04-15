
import { Request, Response } from "express";

import { createVehicle, getSingleVehicle, getVehicles as getVehicleService, deleteVehicle} from "./vehicle.service";

export const createVehicleController = async (req: Request, res: Response) => {

  try {
    const result = await createVehicle(req.body);

    console.log(result);
    res.status(200).json({
      success: true,
      message: "Vehicle created successfully",
      data: result.rows[0]
    });

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
};

export const getVehicles = async (req: Request, res: Response) => {

  try {
    const result = await  getVehicleService();

    console.log(result);
    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: result.rows
    });

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
};

export const getSingleVehicleController = async (req: Request, res: Response) => {

  try {
    const result = await getSingleVehicle(req.params.vehicleId as string);

    console.log(result);
    res.status(200).json({
      success: true,
      message: "Vehicle retrieved successfully",
      data: result,
    });



  }catch (error: any) {
    if (error.status === 404) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }   
  } };


  // import { Request, Response, NextFunction } from "express";
import { updateVehicle, } from "./vehicle.service";

export const updateVehicleController = async (req: Request, res: Response,) => {
  
  
  try {
    const vehicleId = Number(req.params.vehicleId);

    const updatedVehicle = await updateVehicle(vehicleId, req.body);

    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    });
  } catch (err) {
    const error = err as any;
    if (error.status === 404) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    } else {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};


export const deleteVehicleController = async (req: Request, res: Response) => {
  try {
    const vehicleId = Number(req.params.vehicleId);
    await deleteVehicle(vehicleId);

    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully"
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// export const returnVehicleController = async (req: Request, res: Response) => {
//   try {
//     await returnVehicle(req.params.bookingId as unknown as number);
//     res.status(200).json({
  //       success: true,
  //       message: "Vehicle returned successfully"
  //     });
  //   } catch (error: any) {
  //     res.status(500).json({
  //       success: false,
  //       message: error.message
  //     });
  //   }
  // };