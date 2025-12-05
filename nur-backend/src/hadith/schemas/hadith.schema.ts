import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'hadiths' })
export class Hadith extends Document {
  @Prop({ required: true })
  hadithCollection: string;

  @Prop({ required: true, type: Number })
  book: number;

  @Prop({ required: true, type: Number })
  hadith_number: number;

  @Prop({ required: true })
  arabicText: string;

  @Prop({ required: true })
  englishText: string;

  @Prop()
  narrator: string;

  @Prop()
  chapter: string;

  @Prop()
  bookName: string;

  @Prop({ type: Array })
  grades: Array<{
    name: string;
    grade: string;
  }>;

  @Prop({ type: Array })
  references: Array<any>;

  @Prop()
  source: string;

  @Prop()
  license: string;

  @Prop()
  attribution: string;

  @Prop({ default: Date.now })
  fetched_at: Date;
}

export const HadithSchema = SchemaFactory.createForClass(Hadith);
HadithSchema.index({ hadithCollection: 1, book: 1, hadith_number: 1 }, { unique: true });
HadithSchema.index({ hadithCollection: 1 });
HadithSchema.index({ book: 1 });
HadithSchema.index({ arabicText: 'text', englishText: 'text' });
HadithSchema.index({ narrator: 'text' });
