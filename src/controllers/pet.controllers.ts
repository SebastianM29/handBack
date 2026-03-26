import { Request, Response } from "express";
import { IPet } from "../interface/users.interface";
import { servicesReportPet } from "../services/reportPet.services";

export const createPetReport = async(req:Request<{},{},IPet>,res:Response) => {
    try {
        const result = await servicesReportPet(req.body)        
        if(result.error) {
            return res.status(400).json(result)
        }
        res.status(201).json(result)
    } catch (error) {
        res.status(500).json({ error: "Internal server error" })
    }

}