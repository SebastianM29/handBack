import { UserRepo } from "../DAO/repository/userRepo";
import { IUsersRegistered, result } from "../interface/users.interface";

const users = new UserRepo()


export const createUserService =async(user:IUsersRegistered): Promise<result<IUsersRegistered>> => {

return await users.createUser(user)
    
}