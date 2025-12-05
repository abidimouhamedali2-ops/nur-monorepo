import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Dhikr extends Document {
  @Prop({ required: true })
  id: number;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  subcategory: string;

  @Prop({ required: true })
  arabic: string;

  @Prop({ required: true })
  translation: string;

  @Prop({ required: true })
  transliteration: string;

  @Prop({ required: true })
  count: number;

  @Prop({ required: true })
  source: string;

  @Prop({ required: true })
  benefit: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const DhikrSchema = SchemaFactory.createForClass(Dhikr);
