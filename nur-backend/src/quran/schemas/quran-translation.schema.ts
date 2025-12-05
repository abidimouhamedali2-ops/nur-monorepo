import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ collection: 'quran_translations' })
export class QuranTranslation {
  @Prop({ required: true, type: Number })
  surah: number;

  @Prop({ required: true, type: Number })
  ayah: number;

  @Prop({ required: true })
  language: string;

  @Prop({ required: true })
  text: string;

  @Prop({ type: Number })
  resource_id: number;

  @Prop()
  resource_name: string;

  @Prop()
  verse_key: string;

  @Prop()
  source: string;

  @Prop()
  license: string;

  @Prop()
  attribution: string;

  @Prop({ default: Date.now })
  fetched_at: Date;
}

export const QuranTranslationSchema = SchemaFactory.createForClass(QuranTranslation);
QuranTranslationSchema.index({ surah: 1, ayah: 1, language: 1 }, { unique: true });
QuranTranslationSchema.index({ language: 1 });
QuranTranslationSchema.index({ text: 'text' });
