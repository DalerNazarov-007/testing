import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUsersService = {
    create: jest.fn(dto => ({ id: Date.now(), ...dto })),
    findAll: jest.fn(() => [{ id: 1, name: 'John' }]),
    findOne: jest.fn(id => ({ id, name: 'John' })),
    update: jest.fn((id, dto) => ({ id, ...dto })),
    remove: jest.fn(id => ({ deleted: true })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a user', () => {
    const dto: CreateUserDto = { name: 'John', username: 'john123', email: 'john@test.com', password: '1234' };
    expect(controller.create(dto)).toEqual({
      id: expect.any(Number),
      ...dto,
    });
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should return all users', () => {
    expect(controller.findAll()).toEqual([{ id: 1, name: 'John' }]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return one user', () => {
    expect(controller.findOne('1')).toEqual({ id: '1', name: 'John' });
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('should update a user', () => {
    const updateDto = { name: 'Updated' };
    expect(controller.update('1', updateDto)).toEqual({ id: '1', ...updateDto });
    expect(service.update).toHaveBeenCalledWith(1, updateDto);
  });

  it('should remove a user', () => {
    expect(controller.remove('1')).toEqual({ deleted: true });
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
