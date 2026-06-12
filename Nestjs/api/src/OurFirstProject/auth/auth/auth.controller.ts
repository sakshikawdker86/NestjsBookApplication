/* eslint-disable prettier/prettier */


import {Body,Controller,Post,Get} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignUpDto } from "./DTO/signup.dto"
import { LoginDto } from "./DTO/loginDto";

@Controller('auth')
export class AuthController{
  constructor(private authService:AuthService){}

  @Post('/signup')
  signUp(@Body() signUpDto: SignUpDto): Promise<{token:string}> {
    return this.authService.signUp(signUpDto)
  }

  @Get('/login')
  login(@Body() loginDto:LoginDto):Promise<{token:string}>{
      return this.authService.login(loginDto)
  }
}