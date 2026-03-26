import mongoose from "mongoose";
import config from "../config/config";

export const DbConnect =  async ():Promise<void> => {
    try {
        
        await  mongoose.connect(config.mongoUrl as string)
        console.log('conectado a base de datos');
        
    } catch (error) {
        throw error
    
        
    }
}