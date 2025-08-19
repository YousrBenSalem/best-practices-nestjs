import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { GenericService } from 'src/common/service/generic.service';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt' ;

@Injectable()
export class UserService extends GenericService<User>{
constructor(
  @InjectRepository(User) private userRepository: Repository<User>
){
  super(userRepository) ;
}

  async create(createUserDto: CreateUserDto) : Promise<User>{
    const hashed = await bcrypt.hash(createUserDto.password, 10) ;
    return super.create({...createUserDto, password: hashed}) ;
  }

  // async findAll() : Promise<User[]>{
  //   return super.findAll() ;
  // }

  // async findOne(id: number) : Promise<User>{
  //   return super.findOne(id) ;
  // }

  // async findBy(value : any) : Promise<User[]>{
  //   return super.findBy("fullName", value) ;
  // }

  async findByEmail(email : string) : Promise<User | null> {
    return this.userRepository.findOne({where: {email: email}}) ;
  }

  // async update(id: number, updateUserDto: UpdateUserDto) : Promise<User>{
  //   return super.update(id, updateUserDto) ;
  // }

  // remove(id: number) : Promise<void>{
  //   return super.delete(id) ;
  // }
}
