import { IsDate, IsNotEmpty, IsNumber } from "class-validator";

export class CreateAbonnementDto {

    @IsDate()
    @IsNotEmpty()
    date : Date ;

    @IsNotEmpty()
    @IsNumber()
    origin : number ;

    @IsNotEmpty()
    @IsNumber()
    destination  : number ;
}
