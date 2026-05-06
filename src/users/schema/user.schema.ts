import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class UserDoc {
  @Prop({ type: String, required: true, minLength: 3, maxLength: 10 })
  name!: string;

  @Prop({ unique: true, required: true })
  email!: string;

  @Prop({ type: String, required: true })
  password!: string;
}

export const UserSchema = SchemaFactory.createForClass(UserDoc);
