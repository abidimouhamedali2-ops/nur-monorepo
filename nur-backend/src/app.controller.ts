import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return { message: 'Nūr API is running!' };
  }

  @Get('health')
  healthCheck() {
    return { status: 'ok', timestamp: Date.now() };
  }
}
