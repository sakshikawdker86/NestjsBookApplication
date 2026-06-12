/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
// eslint-disable-next-line prettier/prettier
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //we are using pipes globally pipes ka use kia jata hai 
  //agar client se data ara hai usko change krna chate hai 
  //jese agar integer ara hai usko string me convert krdiya 
  //hum custom pipe bhi bna skte hai but yha hum 
  //jo pipe globaly availbale h uska use kia hai 

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
