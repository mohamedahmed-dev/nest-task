import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserDoc, UserSchema } from 'src/users/schema/user.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: UserDoc.name, schema: UserSchema }])],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
