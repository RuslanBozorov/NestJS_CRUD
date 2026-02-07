import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/user.create.dto";



@Controller("users")
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get("all")
    getAllUser(){
        return this.userService.getAllUser()
    }

    @Get(":userId")
    getOneUsers(
        @Param("userId", ParseIntPipe) userId: number,
    ) {
        return this.userService.getOneUsers(userId)
    }


    @Post("add")
    createUser(@Body() payload: CreateUserDto) {
        return this.userService.create(payload)
    }

    @Put("update/:userId")
    updateUser(@Param('userId',ParseIntPipe) userId:number, @Body() data:CreateUserDto){
        return this.userService.update(userId,data)
    }

    @Delete("delete/:userId")
    deleteUser(@Param('userId',ParseIntPipe) userId:number){
        return this.userService.delete(userId)
    }
}
