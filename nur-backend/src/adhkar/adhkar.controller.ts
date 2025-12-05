import { Controller, Get, Query } from '@nestjs/common';
import { AdhkarService } from './adhkar.service';

@Controller('adhkar')
export class AdhkarController {
  constructor(private readonly adhkarService: AdhkarService) {}

  @Get()
  async getAllAdhkar(@Query('category') category?: string) {
    return this.adhkarService.getAllAdhkar(category);
  }

  @Get('categories')
  async getCategories() {
    return this.adhkarService.getCategories();
  }

  @Get('morning')
  async getMorningAdhkar() {
    return this.adhkarService.getAdhkarByCategory('Morning');
  }

  @Get('evening')
  async getEveningAdhkar() {
    return this.adhkarService.getAdhkarByCategory('Evening');
  }

  @Get('prayer')
  async getPrayerAdhkar() {
    return this.adhkarService.getAdhkarByCategory('Prayer');
  }

  @Get(':id')
  async getDhikrById(@Query('id') id: string) {
    return this.adhkarService.getDhikrById(parseInt(id));
  }
}
