import { Router } from "express";

const router = Router();

import { getUser, getSingleUser, updateUserController, deleteUser } from "./user.controller";
import { auth } from "../../middleware/auth";

router.get("/" , auth("admin"), getUser) ;
router.get("/:id" , auth("admin"), getSingleUser) ;
router.put("/:userId" , auth("admin", "customer"),updateUserController);
router.delete("/:userId" , auth("admin"), deleteUser);

export const userRoutes = router;
