import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Response } from "express";
import { timestamp } from "rxjs";


@Catch(HttpException)
export class httpExceptionFilter implements ExceptionFilter{
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp() ; 
        const response = ctx.getResponse<Response>() ;
        const status= exception.getStatus() ;
        response.status(status).json({
            success : false,
            status: status,
            message: exception.message,
            timestamp: new Date().toISOString()
        });

    }
}