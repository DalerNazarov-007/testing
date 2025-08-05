import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

describe('UsersService', () => {
  let service: UsersService;
  let repo: Repository<User>;

  beforeEach(async () => {
    const mockRepo = {
      create: jest.fn().mockImplementation(dto => dto),
      save: jest.fn().mockImplementation(user => Promise.resolve({ id: 1, ...user })),
      find: jest.fn().mockResolvedValue([{ id: 1, name: 'Ali' }]),
      findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Ali' }),
      update: jest.fn().mockResolvedValue({ affected: 1 }),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repo = module.get<Repository<User>>(getRepositoryToken(User));
  });

  it('should create a user', async () => {
    const user = await service.create({ name: 'Ali', username: 'ali', email: 'ali@mail.com', password: '123' });
    expect(user).toHaveProperty('id');
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();
  });

  it('should return all users', async () => {
    const users = await service.findAll();
    expect(users.length).toBeGreaterThan(0);
    expect(repo.find).toHaveBeenCalled();
  });

  it('should return one user', async () => {
    const user = await service.findOne(1);
    expect(user).toHaveProperty('id');
    expect(repo.findOne).toHaveBeenCalledWith(1);
  });

  it('should update a user', async () => {
    const result = await service.update(1, { name: 'New Name' } as any);
    expect(result).toEqual({ affected: 1 });
    expect(repo.update).toHaveBeenCalled();
  });

  it('should delete a user', async () => {
    const result = await service.remove(1);
    expect(result).toEqual({ affected: 1 });
    expect(repo.delete).toHaveBeenCalled();
  });
});
