import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AbonnementService } from './abonnement.service';
import { CreateAbonnementDto } from './dto/create-abonnement.dto';
import { UpdateAbonnementDto } from './dto/update-abonnement.dto';
import { GenericController } from 'src/common/controller/generic.controller';
import { Abonnement } from './entities/abonnement.entity';

@Controller('abonnement')
export class AbonnementController extends GenericController<Abonnement>{
  constructor(private readonly abonnementService: AbonnementService) {
    super(abonnementService)
  }



  // @Post()
  // create(@Body() createAbonnementDto: CreateAbonnementDto) {
  //   return this.abonnementService.create(createAbonnementDto);
  // }

  // @Get()
  // findAll() {
  //   return this.abonnementService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.abonnementService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAbonnementDto: UpdateAbonnementDto) {
  //   return this.abonnementService.update(+id, updateAbonnementDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.abonnementService.remove(+id);
  // }

  
}
