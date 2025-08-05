import { User } from "src/users/entities/user.entity";
import { Column, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Entity } from "typeorm/decorator/entity/Entity";

@Entity()
export class Car {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column() 
  model: string;

  @Column()
  brand: string;

  @Column() 
  price: number;

  @Column() 
  stock: number;\

  @Column()
  year: number;

  @ManyToOne(() => User, (user) => user.cars)
  owner: User;
}
