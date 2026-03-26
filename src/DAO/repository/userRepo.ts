import { IuserRepo, IUsersRegistered, result } from "../../interface/users.interface";
import  User  from "../mongo/models/userModels";



export class UserRepo implements IuserRepo{
    constructor() {

    }
    async createUser(user:IUsersRegistered):Promise<result<IUsersRegistered>> {
      const isValid = [
       user.name,
       user.email,
       user.password
             
      ].every(Boolean)

      if (!isValid) {
        return {
            error:true,
            message:"Faltan campos obligatorios"
        }
        
      }
      try {
        const resp = await User.create(user)
        return {
            error:false,
            message:"Usuario creado exitosamente",
            data:resp
        }
      } catch (error) {
        return {
            error:true,
            message:"Error al crear el usuario"
        }
      }
    }
}