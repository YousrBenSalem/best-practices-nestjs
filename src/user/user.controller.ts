import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserService } from './user.service';

import { GenericController } from 'src/common/controller/generic.controller';
import { User } from './entities/user.entity';

@Controller('user')
export class UserController extends GenericController<User>{
  constructor(private readonly userService: UserService) {
    super(userService)
  }


  @Get("/email/:email")
  findByEmail(@Param("email") email: string) {
    return this.userService.findByEmail(email);
  }


}
