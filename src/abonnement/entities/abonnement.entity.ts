import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Abonnement {
        @PrimaryGeneratedColumn()
        id : number ;
    
        @Column()
        date: Date;

        @Column()
        origine: number;

        @Column()
        destination: number;

}
