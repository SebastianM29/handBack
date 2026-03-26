import { model,Schema } from "mongoose";
import { Document } from "mongoose";
import { IUsersRegistered } from "../../../interface/users.interface";

interface IUsersRegisteredDocument extends Document,IUsersRegistered{}

const userSchema = new Schema<IUsersRegisteredDocument>({
    name: {
        type: String,
        required: true,
              
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    sps:[{
      type: Schema.Types.ObjectId,
      ref: 'Pet', // Debe coincidir exactamente con el nombre del modelo de Pet
    }],
    imagePerfil:{
        type:String,
    },
    visitedveterinary:[{    
        type: String,
    }],
    adoptedPets:[{
        type: Schema.Types.ObjectId,
        ref: 'Pet', // Debe coincidir exactamente con el nombre del modelo de Pet   
    }]


})

export default model<IUsersRegisteredDocument>('User', userSchema)