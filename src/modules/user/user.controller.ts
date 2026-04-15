
import { Request, Response } from "express";
import { userServices } from "./user.service";


export const getUser = async (req: Request, res: Response) => {

  try {
    const result = await userServices.getUser();

    console.log(result);
    res.status(200).json({
      success: true,
      message: "data retrived successfully",
      data: result.rows
    });

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
};
export const getSingleUser = async (req: Request, res: Response) => {

  try {

    const result = await userServices.getSingleUser(req.params.id as string);

    
    if (result.rows.length === 0) {

      res.status(404).json({
        success: false,
        message: "User not found"

      })

    } else {
      res.status(200).json({
        success: true,
        message: "User fetched successfully ",
        data: result.rows[0]

      })

    }

  } catch (error: any) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

};




// export const updateUser = async (req: Request, res: Response) => {
//   try {
//     const { name, email, phone, role } = req.body;
//     const result = await userServices.updateUser(Number(req.params.id), name, email, phone, role);    
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     })  
// };




export const updateUserController = async (req: Request, res: Response) => {
  try {
    const targetUserId = Number(req.params.userId);

    const loggedInUser = (req as any).user;
    // { id, role }

    console.log("user:" , req.user);


    // 🔐 AUTHORIZATION CHECK
    if (
      loggedInUser.role !== "admin" && loggedInUser.id !== targetUserId
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this user",
      });
    }

    // 🔒 Prevent customer from changing role
//     if (loggedInUser.role !== "admin" && "role" in req.body) {
//   throw {
//     status: 403,
//     message: "You are not allowed to change role",
//   };
// }

const role =
      loggedInUser.role === "admin" ? req.body.role : undefined;
console.log("ROLE:" , role);
    const updatedUser = await userServices.updateUser(targetUserId, req.body.name, req.body.email, req.body.phone, role);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } 
    catch (err: any) {
  res.status(err.status || 500).json({
    success: false,
    message: err.message,
    });
  }
};



export const deleteUser = async (req: Request, res: Response) => {

  try {
    await userServices.deleteUser(req.params.userId as string);   
     console.log("PARAM:", req.params);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });   

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })  
  }
};




// {
//         "email": "midmariampower@gmail.com",
//         "password": "4r65uyf#$2"

//      "email": "lilgappupower@gmail.com",
//     "password": "4r65&*^@#!%"
    
//      "name": "greatgappu",
//     "email": "greatgappupower@gmail.com",
//     "phone": "+1234567893",
//     "role": "admin",
//     "password": "4#$%^#*^@#!%"
// token for greatgappu 
//  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiZ3JlYXRnYXBwdSIsImVtYWlsIjoiZ3JlYXRnYXBwdXBvd2VyQGdtYWlsLmNvbSIsImlkIjo1LCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NzU3MTI4MjksImV4cCI6MTc3NjU3NjgyOX0.c74wgeSC39WnFCwDi8R758Gr4EmKgxxVYSUc8IoeDno



//    "name": "midmariampower",
//     "email": "midmariampower@gmail.com",
//     "phone": "67862918698",
//     "role": "customer",
//     "password": "4r65uyf#$2"
// //     

//  "name": "indur",
//     "email": "indur@gmail.com",
//     "phone": "67862918698",
//     "role": "customer",
//     "password": "4r65uyf#$2"
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiaW5kdXIiLCJlbWFpbCI6ImluZHVyQGdtYWlsLmNvbSIsImlkIjo3LCJyb2xlIjoiY3VzdG9tZXIiLCJpYXQiOjE3NzYxODUwODIsImV4cCI6MTc3NzA0OTA4Mn0.uzB7hi2XGnyJZnwQ_ylU2JxK3vbbDqGYu3C1RZrMeJM",