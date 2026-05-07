import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserDoc, UserSchema } from './schema/user.schema';
import { UsersService } from './users.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [MongooseModule.forFeature([{ name: UserDoc.name, schema: UserSchema }]), AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
