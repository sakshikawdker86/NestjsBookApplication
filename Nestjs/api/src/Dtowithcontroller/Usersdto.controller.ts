/* eslint-disable prettier/prettier */
import {Body,Controller,Post,Put} from "@nestjs/common";

class ShowDTO {
    id:number;
    name:string;
    rating:number;
    type:string

}

@Controller("users")
export class UsersdtoController{
//     //{
//     "success": true,
//     "data": {
//         "id": 1,
//         "name": "sonu",
//         "rating": 1,
//         "type": "human"
//     }
// }
//output  @Example 1: Body Object
    @Post("video")
    addVideo(@Body() requestData:Record<string,any>){
        console.log(requestData);
        return {success:true,data:requestData}
    }

      // @Example 2: Extract `name` from Body Object
    //   {
    //     "message": "Show added",
    //     "show": "sonu"
    // }
    @Post("show")
    addShow(@Body("name") name:string){
        return {message:"Show added",show:name}
    }

     // @Example 3: Extract mutliple keys from Body Object
    //  {
    //     "message": "Data extracted",
    //     "show": "sonu",
    //     "movieId": 1
    // }
     @Post("movie")
     addMovie(@Body("name") name:string,@Body("id") id:number){
        return { message: "Data extracted", show: name, movieId: id}
     }

     // @Example 4: Using `DTO (Data Transfer Object)` for data type
    //  {
    //     "message": "Show updated",
    //     "name": "lol",
    //     "id": 2
    // }
     @Put("show")
     updateShow(@Body() show:ShowDTO){
        console.log(ShowDTO)
        return { message: "Show updated", name: show.name, id: show.id };
     }


}