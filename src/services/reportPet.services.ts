import { PetReport } from "../DAO/repository/petReport"
import { IPet, result } from "../interface/users.interface"

const PetRep  = new PetReport()

export const servicesReportPet = async(pet:IPet):Promise<result<IPet>> => {
  return await PetRep.createPetReport(pet)

}