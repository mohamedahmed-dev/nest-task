import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserDoc } from './schema/user.schema';
import { CreateUserDto } from './dtos/createUser.dto';
import { UpdateUserDto } from './dtos/updateUser.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectModel(UserDoc.name) private userModel: Model<UserDoc>) {}

  async findAll(): Promise<CreateUserDto[]> {
    return await this.userModel.find();
  }

  async findOne(id: string) {
    return await this.userModel.findById(id);
  }

  async create(dto: CreateUserDto) {
    const saltRounds = await bcrypt.genSalt(10);
    const hashedPwd = await bcrypt.hash(dto.password, saltRounds);
    return await this.userModel.create({ ...dto, password: hashedPwd });
  }

  async updateOne(id: string, dto: UpdateUserDto) {
    return await this.userModel.findByIdAndUpdate(id, dto, { new: true });
  }

  async deleteOne(id: string): Promise<null> {
    return await this.userModel.findByIdAndDelete(id);
  }
}
