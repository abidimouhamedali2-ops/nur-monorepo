import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ collection: 'quran_verses' })
export class QuranVerse {
  @Prop({ required: true, type: Number })
  surah: number;

  @Prop({ required: true, type: Number })
  ayah: number;

  @Prop({ required: true })
  text_ar: string;

  @Prop()
  text_simple: string;

  @Prop({ type: Number })
  page: number;

  @Prop({ type: Number })
  juz: number;

  @Prop({ type: Number })
  hizb: number;

  @Prop({ type: Number })
  rub: number;

  @Prop({ type: Object })
  sajdah?: {
    id: number;
    recommended: boolean;
    obligatory: boolean;
  };

  @Prop()
  verse_index: string;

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

export const QuranVerseSchema = SchemaFactory.createForClass(QuranVerse);
QuranVerseSchema.index({ surah: 1, ayah: 1 }, { unique: true });
QuranVerseSchema.index({ juz: 1 });
QuranVerseSchema.index({ page: 1 });
QuranVerseSchema.index({ verse_index: 1 });
QuranVerseSchema.index({ text_ar: 'text' });
