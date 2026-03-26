import { IPet, IPetReport, result } from "../../interface/users.interface";
import PetModel from "../mongo/models/petModels";





export class PetReport implements IPetReport{

    async createPetReport(pet:IPet):Promise<result<IPet>> {
        const isValid = [
        pet.specie, 
        pet.photoUrl, 
        pet.reportedBy,
        pet.reporterType, 
        pet.location?.coordinates
        ].every(Boolean);
        
        if (!isValid) {
            return {error:true, message:"Faltan campos obligatorios"};
            
        }
        if (pet.reporterType === 'occasional') {
        // Al ocasional le pedimos el email o número obligatoriamente ahora
        if (!pet.reportedBy) {
            return { error: true, message: "El usuario ocasional debe dejar un contacto" };
        }
       }

        if(pet.reporterType === 'registered') {
            if (!pet.reportedBy) {
                return {error:true, message:"El campo 'reportedBy' es obligatorio para usuarios registrados"};
                
            }
        }

        try {
            const newPet = await PetModel.create(pet)
            return {error:false, message:"Mascota reportada con éxito", data:newPet}
            
        } catch (error) {
            return { error: true, message: "Error al guardar en base de datos" };
        }

    }


}