import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './common/interseptors/transform.interceptor';
import { httpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // sécurité 
  app.use(helmet()) ;
  app.enableCors({origin:["http://0.0.0.0:5000"]})

  //validation 
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true
    })
  )


    // format de réponse standard
    app.useGlobalInterceptors(new TransformInterceptor())

    // gestion des erreurs
    app.useGlobalFilters(new httpExceptionFilter())

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
