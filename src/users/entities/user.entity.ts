import { Car } from "src/cars/entities/car.entity";
import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Column } from "typeorm/decorator/columns/Column";

@Entity()
export class User {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column()
  name: string;

  @Column()
  username: string;

  @Column({ unique: true })
  email: string;

  @Column() 
  password: string;

  @Column({ default: 'USER' }) 
  role: string;

  @OneToMany(() => Car, (car) => car.owner)
  cars: Car[];
}
