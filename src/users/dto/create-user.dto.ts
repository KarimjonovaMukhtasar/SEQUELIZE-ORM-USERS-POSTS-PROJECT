import { IsNotEmpty, IsString, IsNumber, IsPositive } from "class-validator"

export class CreateUserDto {
   @IsString()
   @IsNotEmpty()
   username: string

   @IsString()
   @IsNotEmpty()
   password: string

   @IsString()
   @IsNotEmpty()
   email: string

   @IsNumber()
   @IsPositive()
   age: number
}
