/* eslint-disable prettier/prettier */
import { Controller, Get, Headers } from '@nestjs/common';

@Controller('users')
export class UsersController {
  // @Example 1: Headers Params Object
//isse headers set hote hai url me 
  @Get('headers')
  getHeaders(@Headers() headers: Record<string, any>) {
    console.log(headers);
    return headers;
  }
     // @Example 2: Extract `User-Agent` header from Headers Object
     //isse user agent pta chlega a konsa hai url me 

   @Get("runtime")
   getRunTime(@Headers("User-Agent") ua : string){
    console.log(ua);
    return {runtime : ua};
   }

    // @Example 3: Extract multiple headers from Headers Object
    @Get("multi-headers")
    getRuntimeAndCache(
      @Headers("User-Agent") ua: string,
      @Headers("Cache-Control") cache: string
    ){
      console.log(cache);
      return { runtime: ua, cacheControl: cache };
    }

}
