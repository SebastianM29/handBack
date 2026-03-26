


export type result<data> = {error:true, message:string} | {error:false,message:string, data:data}


interface IAddUserServices {
    name:string,
    phone:string,
    addPets?:string[]
}

interface IBenefactor {
    id:string,
    petName:string,
    class:string,
}

interface IDonation {
    donorEmail: string;
    item: string;      // Ej: "Bolsa Premium 10kg"
    status: 'paid' | 'delivered';
    date: Date;
}

interface IShelter {
    id: string;
    name: string;
    alias: string; // Para que la gente les transfiera directo
    cbu: string;
    phone: string;
    verified: boolean; // Un check azul que vos les das para dar confianza
}

//interfaz usuarios registrados 
export interface IUsersRegistered {
    name:string,
    email:string,
    password:string,
    sps:string[] | IBenefactor[],
    imagePerfil?:string,
   

    visitedveterinary?:string[],
    adoptedPets?:string[] | IPet[],
}

//interfaz para usuarios ocasionales, sin contraseña
export interface IUsersPublic {
    imageUrl: string,
    number:string,
    email?:string,
    sps?:IBenefactor[],
}

//interfaz para veterinarias
export interface IVeterinary {
     
     name:string,
     address:string,
     isPremium:boolean,
     cuit?:string,
     addUserServices?:IAddUserServices[]
            
}

export interface IPet {
    id:string,
    specie: 'dog' | 'cat' | 'other',
    gender?: 'male' | 'female',
    healthStatus?:string,

    location:{
        type:'Point',
        coordinates: [number, number],
    },
    photoUrl:string,
    reportedBy:string,

    donation?:IDonation[],
    protectHouse?:String |IShelter,
    helpedBy?: string[];   // Array de IDs de personas que aportaron algo (comida, tránsito, etc.)
    adoptedBy?: string;    // El que se lo llevó a casa para siempre
    // Para saber qué tipo de usuario la reportó y qué permisos tiene
    reporterType: 'registered' | 'occasional';

    

} 

export interface IPetReport {
    createPetReport(pet:IPet): Promise<result<IPet>>
}

export interface IuserRepo {
    createUser(user:IUsersRegistered):Promise<result<IUsersRegistered>>
}