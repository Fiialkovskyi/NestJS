import { Controller, Get, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  getUsers() {
    return 'You sent get request to /users';
  }

  @Post()
  createUsers() {
    return 'You sent post request to /users';
  }
}
