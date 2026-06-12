/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import {MongooseModule} from "@nestjs/mongoose";
import {ConfigModule} from "@nestjs/config";
import { BookModule } from './OurFirstProject/Book/book.module';
import { AuthModule } from './OurFirstProject/auth/auth/auth.module';

@Module({
  imports: [
     ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
     }),
     MongooseModule.forRoot(process.env.DB_URI),
     BookModule,
    AuthModule
     
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
