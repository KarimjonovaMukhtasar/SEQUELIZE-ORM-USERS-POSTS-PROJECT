import { IsNotEmpty, IsString, IsUUID } from "class-validator"

export class CreatePostDto {
   @IsString()
   @IsNotEmpty()
   title: string

   @IsString()
   @IsNotEmpty()
   content: string

   @IsUUID()
   @IsNotEmpty()
   userId: string
}