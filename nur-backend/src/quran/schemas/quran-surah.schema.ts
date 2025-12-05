import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ collection: 'quran_surahs' })
export class QuranSurah {
  @Prop({ required: true, type: Number, unique: true })
  id: number;

  @Prop({ required: true })
  name_ar: string;

  @Prop()
  name_simple: string;

  @Prop()
  name_complex: string;

  @Prop()
  english_name: string;

  @Prop({ required: true, type: Number })
  verses_count: number;

  @Prop({ type: Number })
  revelation_order: number;

  @Prop()
  revelation_place: string;

  @Prop({ default: true })
  bismillah_pre: boolean;

  @Prop()
  pages: [number, number];

  @Prop()
  source: string;

  @Prop()
  license: string;

  @Prop()
  attribution: string;

  @Prop({ default: Date.now })
  fetched_at: Date;
}

export const QuranSurahSchema = SchemaFactory.createForClass(QuranSurah);
QuranSurahSchema.index({ id: 1 }, { unique: true });
QuranSurahSchema.index({ revelation_order: 1 });
