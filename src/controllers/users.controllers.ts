import { IUsersRegistered } from "../interface/users.interface";
import { Request,Response } from "express";
import { createUserService } from "../services/user.services";

export const createUser =  async (req:Request<{},{},IUsersRegistered>, res:Response) => {
    try {
        const user = req.body
       const resp = await createUserService(user)
       if (resp.error) {
           return res.status(400).json(
            {
                msg:resp.message
            }
            )
       } 
            res.status(201).json({
                msg:resp.message,
                data:resp.data
            })
       
    } catch (error) {
        res.status(500).json({
            error:`Error en el server`
        })
    }
}