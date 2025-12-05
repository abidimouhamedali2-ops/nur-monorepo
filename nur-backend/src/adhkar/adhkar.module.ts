import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdhkarController } from './adhkar.controller';
import { AdhkarService } from './adhkar.service';
import { Dhikr, DhikrSchema } from './schemas/dhikr.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Dhikr.name, schema: DhikrSchema }])],
  controllers: [AdhkarController],
  providers: [AdhkarService],
  exports: [AdhkarService],
})
export class AdhkarModule {}
