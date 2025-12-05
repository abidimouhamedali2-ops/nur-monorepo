import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class QuranSurah extends Document {
  @Prop({ required: true })
  id: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  englishName: string;

  @Prop({ required: true })
  englishTranslation: string;

  @Prop({ required: true })
  revelationType: string;

  @Prop({ required: true })
  verses: number;
}

@Schema()
export class QuranVerse extends Document {
  @Prop({ required: true })
  id: number;

  @Prop({ required: true })
  surah: number;

  @Prop({ required: true })
  ayah: number;

  @Prop({ required: true })
  text: string;

  @Prop({ required: true })
  translation: string;
}

export const QuranSurahSchema = SchemaFactory.createForClass(QuranSurah);
export const QuranVerseSchema = SchemaFactory.createForClass(QuranVerse);
