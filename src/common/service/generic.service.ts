import { BadRequestException, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";

export abstract class GenericService<E extends {id:number}> {
    constructor(
        protected readonly repository : Repository<E> 
    ) {}
    async create(data: any) : Promise<E>{
        try {
            return await this.repository.save(data);
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async findAll(): Promise<E[]> {
        try {
            return this.repository.find() ;
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async findOne(id: number): Promise<E>{
        try {
            const entity = await this.repository.findOneBy({id} as any) ;
            if (!entity){
                throw new NotFoundException("entity not Found !") ;
            }
            return entity;

        } catch (error) {
            throw new NotFoundException(error.message);
            
        }
    }

    async findBy(field: keyof E, value : any): Promise<E[]>{
        try {
            const entities = await this.repository.find({where : {[field] : value}} as any) ;
            if (!entities || entities.length===0){
                throw new NotFoundException(`${String(field)} Not found with value ${value} `) ;
            }
            return entities;

        } catch (error) {
            throw new NotFoundException(error.message);
            
        }
    }

    async update(id: number, data: any): Promise<E>{
        try {
            await this.repository.update({id} as any, data) ;
            return this.findOne(id);
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    async delete(id: number): Promise<void>{
        try {
            await this.repository.delete({id} as any) ;
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }
}
