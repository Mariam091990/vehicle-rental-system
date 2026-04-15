import {Router} from "express";
import { createVehicleController, deleteVehicleController, getSingleVehicleController, getVehicles, updateVehicleController } from "./vehicle.controller";
import { auth } from "../../middleware/auth";   
import { deleteVehicle } from "./vehicle.service";

const router = Router();

router.post("/", auth("admin"), createVehicleController);
router.get("/", auth("admin", "customer"), getVehicles);
router.get("/:vehicleId", auth("admin"), getSingleVehicleController);
router.put("/:vehicleId", auth("admin"), updateVehicleController);
router.delete("/:vehicleId", auth("admin"), deleteVehicleController);

export default router;  





// {
//     "name": "greatgappu",
//     "email": "greatgappupower@gmail.com",
//     "phone": "+1234567893",
//     "role": "admin",
//     "password": "4#$%^#*^@#!%"
// }