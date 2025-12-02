import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/users/entities/user.entity';
import { Post } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post) private post: typeof Post, 
  @InjectModel(User) private user: typeof User){}
  async create(createPostDto: CreatePostDto) {
    const existingPost = await this.post.findOne({where: {title: createPostDto.title}, include: [User]})
    if(existingPost){
      throw new ConflictException(`THIS TITLED POST ALREADY EXISTS IN THE DATABASE!`)
    }
    const existingUserId = await this.user.findOne({where: {id: createPostDto.userId}, include: [Post]})
    if(!existingUserId){
      throw new NotFoundException(`NOT FOUND SUCH A USER ID! CHECK THE USERID!`)
    }
    const newPost = await this.post.create({...createPostDto})
    return {
      success: true,
      message: `SUCCESSFULLY CREATED THE POST`,
      data: newPost,
    };
  }

  async findAll() {
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL THE POSTS!`,
      data: await this.post.findAll()
    };
  }

  async findOne(id: string) {
    const searchedPost = await this.post.findOne({where: {id}, include: [User]})
    if(!searchedPost) throw new NotFoundException(`NOT FOUND SUCH A POST ID!`)
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ONE POST FROM THE DATABASE!`,
      data: searchedPost
    };
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    const checkExists = await this.post.findOne({where: {id}, include: [User]})
    if(!checkExists) throw new NotFoundException(`NOT FOUND SUCH A POST ID!`)
    const userId = updatePostDto.userId || null
  if(userId){
     const checkUserId = await this.user.findOne({where: {id: userId}})
     if(!checkUserId) throw new NotFoundException(`NOT FOUND SUCH A USER ID`)
  } 
     await this.post.update({updatePostDto}, {where: {id}})
     const updatedPost = await this.post.findOne( {where: {id}})
    return {
      success: true,
      message: `SUCCESSFULLY UPDATED THE POST`,
      data: updatedPost
    };
  }

  async remove(id: string) {
   const checkExists = await this.post.findOne({where: {id}})
   if(!checkExists) throw new NotFoundException(`NOT FOUND SUCH A POST ID!`)
    await this.post.destroy({where: {id}})
    return {success: true, message: `SUCCESSFULLY DELETED THE POST!`};
  }
}
