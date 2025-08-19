import { Body, Controller, Delete, Get, HttpStatus, Param, Post, Put, Res } from "@nestjs/common";
import { GenericService } from "../service/generic.service";

@Controller()
export abstract class GenericController <E extends {id: number}>{
    constructor(private readonly service: GenericService<E>) {
    }

    @Post()
    async create(@Body() data: any, @Res() res){
        try {
            const created = await this.service.create(data) ;
            return res.status(HttpStatus.CREATED).json({
                success : true,
                message : "Created successfully",
                data: created
            })
        } catch (error) {
            return res.status(HttpStatus.BAD_REQUEST).json({
                success : false,
                message : error.message || "Error creating Record",
                data: null
            })
        }
    }

    @Get()
    async findAll(@Res() res){
        try {
            const result = await this.service.findAll() ;
            return res.status(HttpStatus.OK).json({
                success : true,
                message : "fetched all records successfully",
                data: result
            })
        } catch (error) {
            return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
                success : false,
                message : error.message || "Error Fetching Record",
                data: null
            })
        }
    }

    @Get("/:id")
    async findOne(@Param("id") id: number, @Res() res){
        try {
            const result = await this.service.findOne(id) ;
            if (!result) {
                return res.status(HttpStatus.NOT_FOUND).json({
                    success : false,
                    message : "No record found",
                    data: null
                })
            }
            return res.status(HttpStatus.OK).json({
                success : true,
                message : "fetched the record successfully",
                data: result
            })
        } catch (error) {
            return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
                success : false,
                message : error.message || "Error Fetching Record",
                data: null
            })
        }
    }

    @Get("/:field/:value")
    async findBy(@Param("field") field: string, @Param("value") value : any, @Res() res){
        try {
            const result = await this.service.findBy(field as keyof E,value) ;
            if (!result) {
                return res.status(HttpStatus.NOT_FOUND).json({
                    success : false,
                    message : "No records found",
                    data: null
                })
            }
            return res.status(HttpStatus.OK).json({
                success : true,
                message : "fetched the records successfully",
                data: result
            })
        } catch (error) {
            return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
                success : false,
                message : error.message || "Error Fetching Records",
                data: null
            })
        }
    }

    @Put("/:id")
    async update(@Param("id") id: number, @Body() data: any, @Res() res){
        try {
            const result = await this.service.update(id, data) ;

            return res.status(HttpStatus.OK).json({
                success : true,
                message : "Record updated successfully",
                data: result
            })
        } catch (error) {
            return res.status(HttpStatus.BAD_REQUEST).json({
                success : false,
                message : error.message || "Error Updating Record",
                data: null
            })
        }
    }

    @Delete("/:id")
    async delete(@Param("id") id: number, @Res() res){
        try {
            await this.service.delete(id) ;

            return res.status(HttpStatus.OK).json({
                success : true,
                message : "Record deletes successfully",
            })
        } catch (error) {
            return res.status(HttpStatus.BAD_REQUEST).json({
                success : false,
                message : error.message || "Error Deleting Record",
            })
        }
    }
}