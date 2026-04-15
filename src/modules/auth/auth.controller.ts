
import { Request, Response } from "express";
import { registerUser, loginUser } from "./auth.service";



export const signup = async (req: Request, res: Response) => {


  try {
    const user = await registerUser(req.body);

    console.log(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: { user }
    });

  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const signin = async (req: Request, res: Response) => {

  try {
    const result = await loginUser(req.body.email, req.body.password);
    console.log( { result });
   

    res.status(200). json({
  success:true ,
  message: "login successful" ,
  data: {  result }
 });

  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};