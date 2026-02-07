import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/user.create.dto";
import path from "path";
import fs from 'fs'
@Injectable()
export class UserService {
private dbPath = path.join(process.cwd(),'src','db.json')

private readDb():{users:CreateUserDto[]}{
    const data = fs.readFileSync(this.dbPath,'utf-8')
    return JSON.parse(data)
}

private writeDb(data:{users:CreateUserDto[]}){
    fs.writeFileSync(this.dbPath,JSON.stringify(data,null,4),'utf-8')
}

    getOneUsers(userId:number) {
       const db = this.readDb()
       const user = db.users.find(user => user.id == userId)
       if(!user) return "User topilmadi"
       return user
    }

    getAllUser(){
        return this.readDb().users
    }

    create(createUserDto:CreateUserDto){
        const db = this.readDb()
        const newUser = {
        ...createUserDto,
            id:Date.now()
        }

        db.users.push(newUser)
        this.writeDb(db)
        return newUser
    }

   
    update(userId:number,data:CreateUserDto){
        const db = this.readDb();

        const userIndex = db.users.findIndex(user => user.id == userId)
        if(userIndex === -1) return "Bunday user topilmadi"

        const updateUser:CreateUserDto = {
            ...db.users[userIndex],
            ...data,
            id:userId,

        }
        db.users[userIndex] = updateUser
        this.writeDb(db)
        return updateUser
    }


    delete(userId:number){
        const db = this.readDb()
        const length = db.users.length
        db.users = db.users.filter(user => user.id !== userId)
        if(db.users.length === length){
            return "User topilmadi"
        }

        this.writeDb(db)

        return{
            message:"User muvaffaqiyatli o'chirildi",
            userId
        }
    }

    
}