import { randomUUID } from "crypto";
import { LocationModel,ILocation } from "../models/location.model";


export class LocationService {
    async createLocation(data: ILocation){
        const newLocation = new LocationModel({
            ...data,
            locationId: randomUUID()
        })
        return await newLocation.save();
    }
    
    /*
        TODO: agregando paginacion
        -> total de paginas para el calculo de items: 214 items
        -> operacion de division para paginas - 1 * limites
        -> items per page: 20 items -> 10 paginas
        -> agregar la pagina que debemos consultar /{page}
    */ 

    async getLocations(page: number){
        const limit = 20;
        const skip = (page - 1) * limit;
        // const pipeline = [
        //   {
        //     $select: "_id",
        //   },
        //   {
        //     $lookup: {
        //       from: "users",
        //       localField: "userId",
        //       foreignField: "responsible",
        //       as: "user_info",
        //     },
        //   },
        //   {
        //     $skip: skip,
        //   },
        //   {
        //     $limit: limit,
        //   },
        // ];
        // const newLocation = await LocationModel.aggregate(pipeline);
        const locations = await LocationModel.find()
          .select("-_id")
          .lean()
          .skip(skip)
          .limit(20);
        return (locations);
    }
}