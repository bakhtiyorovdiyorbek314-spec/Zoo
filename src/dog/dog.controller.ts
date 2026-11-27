import { Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service.js';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}
  //localhost:3000/dog
  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  //localhost:3000/cat/greet
  //   @Get('greet/:id')
  //   public introduce(@Req() request: Request): string {
  //     console.log('params:', request.params);
  //     console.log('query:', request.query);
  //     return this.dogService.introduce();
  //   }

  @Get('greet/:id')
  public introduce(@Param() params: any, @Query('age') query: any): string {
    console.log('params:', params);
    console.log('query:', query);
    return this.dogService.introduce();
  }
}
