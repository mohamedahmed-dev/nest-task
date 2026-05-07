import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto';
import { UpdateUserDto } from './dtos/updateUser.dto';
import { UsersService } from './users.service';
import { AuthService } from 'src/auth/auth.service';
import { AuthenticationGuard } from 'src/common/guards/authentication/authentication.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService, private authService: AuthService) {}

  @Get()
  @UseGuards(AuthenticationGuard)
  async findAll(): Promise<CreateUserDto[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<CreateUserDto | null> {
    return this.usersService.findOne(id);
  }

  @Post()
  async create(@Body() payload: CreateUserDto): Promise<CreateUserDto> {
    return this.usersService.create(payload);
  }

  @Post('/login')
  async login(@Body() payload) {
    return await this.authService.login(payload);
  }

  @Patch(':id')
  async updateOne(@Body() payload: UpdateUserDto, @Param('id') id: string): Promise<CreateUserDto | null> {
    return this.usersService.updateOne(id, payload);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteOne(@Param('id') id: string): Promise<null> {
    return this.usersService.deleteOne(id);
  }
}
