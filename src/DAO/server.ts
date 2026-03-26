
import cors from "cors"
import type { Application } from "express"; 
import express from "express";
import { DbConnect } from "../db/dbConnection";
import petRoutes from "../routes/pet.routes";


interface Iserver {
    init():void,
    middleware():void,
    router():void,
    listen():void,
    connectDB():void
}


export class Server implements Iserver {
    private app: Application

    constructor() {
        this.app = express()
    }

    init(): void {
        this.middleware()
        this.router()
        this.connectDB()
    }   

    middleware(): void {
         //para json
    this.app.use(express.json())
    //para formularios
    this.app.use(express.urlencoded({extended:true}))
    this.app.use(cors())
    this.app.use(express.static('public'))
    }

    router() : void {
        this.app.use("/report", petRoutes)

    }

    async connectDB(): Promise<void> {
        await DbConnect()
    }

    listen(): void {
        this.app.listen(3000, () => {
            console.log("Server is running on port 3000")
        })

}
}