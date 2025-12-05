import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HadithController } from './hadith.controller';
import { HadithService } from './hadith.service';
import { Hadith, HadithSchema } from './schemas/hadith.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Hadith.name, schema: HadithSchema }])],
  controllers: [HadithController],
  providers: [HadithService],
  exports: [HadithService],
})
export class HadithModule {}
