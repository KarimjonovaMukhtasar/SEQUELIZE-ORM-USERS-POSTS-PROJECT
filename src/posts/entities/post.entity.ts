import { Column, DataType, Table, Model, ForeignKey, BelongsTo } from "sequelize-typescript";
import { User } from "src/users/entities/user.entity";

@Table({tableName: 'posts',  timestamps: true})
export class Post extends Model{
     @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4(),
        primaryKey: true
     })
     declare id: string

     @Column({
        type: DataType.STRING,
     })
     title: string

     @Column({
        type: DataType.STRING,
        allowNull: false
     })
     content: string


     @ForeignKey(() => User)
     @Column({
        type: DataType.UUID,
        allowNull: false
     })
     userId: string

     @BelongsTo(() => User)
     user: User
}   
