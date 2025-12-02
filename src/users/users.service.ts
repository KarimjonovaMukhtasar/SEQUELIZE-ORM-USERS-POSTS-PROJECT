import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entities/user.entity';
import { Post } from 'src/posts/entities/post.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private user: typeof User,
    @InjectModel(Post) private post: typeof Post,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const checkDuplicate = await this.user.findOne({
      where: { email: createUserDto.email },
    });
    if (checkDuplicate)
      throw new NotFoundException(`THIS USER ALREADY EXISTS!`);
    const data = await this.user.create({ ...createUserDto });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED THE DATA`,
      data,
    };
  }

  async findAll() {
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL USERS`,
      data: await this.user.findAll({ include: [Post] }),
    };
  }

  async findOne(id: string) {
    const checkExists = await this.user.findOne({
      where: { id },
      include: [Post],
    });
    if (!checkExists)
      throw new NotFoundException(`THE USER ID CANNOT BE FOUND`);
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED THE USER`,
      data: checkExists,
    };
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const checkExists = await this.user.findOne({
      where: { id },
      include: [Post],
    });
    if (!checkExists) throw new NotFoundException(`THE USER ID CANNOT BE FOUND`);
    await this.user.update({...updateUserDto}, {where: {id}})
    const updatedUser = await this.user.findOne({where: {id}})
    return {
      success: true,
      message: `SUCCESSFULLY UPDATED THE USER`,
      data: updatedUser
    };
  }

  async remove(id: string, force: boolean) {
    const checkUserId = await this.user.findOne({where: {id}, include: [{model: Post}]})
    if(!checkUserId) throw new NotFoundException(`NOT FOUND SUCH A USER ID!`)
    const postsCount = await this.post.count({where: {userId: id}})
  if(postsCount === 0){
    await this.user.destroy({where: {id}})
    return {
      success: true,
      message: `SUCCESSFULLY DELETED THE USER BECAUSE THIS USER HAS NO POSTS!`
    }
  }else{   
    if(force){
      // agar user rozi bo'lgan bo'lsa o'chadi hammasi postlar va user
       await this.post.destroy({where: {userId: id}})
       await this.user.destroy({where: {id}})
       return {
        success: true,
        message: `SUCCESSFULLY DELETED THE USER AND THE USER'S POSTS TOO!`
       }
    }
    // aks holda ogohlantirish xabari qaytadi
    throw new BadGatewayException(`SORRY, YOU CANNOT DELETE THE USER,
       BECAUSE YOU HAVE POSTS IN THE DATABASE! DELETE YOUR POSTS FIRST AND THEN DELETE THE USER!`) 
  }
  }
}
