import { model,Schema } from "mongoose";
import { Document } from "mongoose";
import { IPet } from "../../../interface/users.interface";

interface IPetM extends Document,IPet{}

const petSchema = new Schema<IPetM>({
    specie: {
        type: String,
        enum: ['dog', 'cat', 'other'],
        required: true,
    },
    gender:{
        type: String,
        enum: ['male', 'female'],
        
    },
    healthStatus: {
        type: String
    },
    location:{
       type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], required: true } // [longitud, latitud]
    },
    photoUrl: {
        type: String,
        required: true, 
    },
    reportedBy: {
        type: String,
        required: true,
    },
    donation:[{
        donorEmail: {
            type: String,
            required: true,
        },
        item:{
            type: String,
            required: true,
        },
        status:{
            type: String,
            enum: ['paid', 'delivered'],
            required: true,
        },
        date: {
            type: Date,
            default:Date.now,
        }
    }],
    protectHouse: {
    type: Schema.Types.ObjectId, 
    ref: 'Shelter', // Debe coincidir exactamente con el nombre del modelo de refugios
    required: false // Sigue siendo opcional
    },
    helpedBy: [{
        type: String,
    }],
    adoptedBy: {
        type: String,

    }

    
})

export default model<IPetM>('Pet', petSchema)
