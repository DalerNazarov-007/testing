import { Test, TestingModule } from '@nestjs/testing';
import { Car } from './entities/car.entity';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';

describe('CarController', () => {
  let carController: CarsController;
  let carService: CarsService;

  const mockCars: Car[] = [
    { id: 1, model: 'Toyota', year: 2020, owner: null },
    { id: 2, model: 'Honda', year: 2022, owner: null },
  ];

  const mockCarsService = {
    findAll: jest.fn().mockResolvedValue(mockCars),
    findOne: jest.fn().mockImplementation((id: number) =>
      Promise.resolve(mockCars.find(car => car.id === id)),
    ),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [CarsController],
      providers: [
        {
          provide: CarsService,
          useValue: mockCarsService,
        },
      ],
    }).compile();

    carController = moduleRef.get<CarsController>(CarsController);
    carService = moduleRef.get<CarsService>(CarsService);
  });

  it('should be defined', () => {
    expect(carController).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cars', async () => {
      const result = await carController.findAll();
      expect(result).toEqual(mockCars);
      expect(carService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a car by ID', async () => {
      const result = await carController.findOne(1);
      expect(result).toEqual(mockCars[0]);
      expect(carService.findOne).toHaveBeenCalledWith(1);
    });

    it('should return undefined for a non-existing car', async () => {
      const result = await carController.findOne("99");
      expect(result).toBeUndefined();
    });
  });
});
