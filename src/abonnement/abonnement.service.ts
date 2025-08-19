import { Injectable } from '@nestjs/common';
import { CreateAbonnementDto } from './dto/create-abonnement.dto';
import { UpdateAbonnementDto } from './dto/update-abonnement.dto';
import { GenericService } from 'src/common/service/generic.service';
import { Abonnement } from './entities/abonnement.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AbonnementService extends GenericService<Abonnement>{
  constructor(
    @InjectRepository(Abonnement) private abRepository: Repository<Abonnement>
  ){
    super(abRepository) ;
  }


  // create(createAbonnementDto: CreateAbonnementDto) {
  //   return 'This action adds a new abonnement';
  // }

  // findAll() {
  //   return `This action returns all abonnement`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} abonnement`;
  // }

  // update(id: number, updateAbonnementDto: UpdateAbonnementDto) {
  //   return `This action updates a #${id} abonnement`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} abonnement`;
  // } 
}
