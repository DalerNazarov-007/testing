import { Test, TestingModule } from '@nestjs/testing';
import { CarsService } from './cars.service';

describe('CarsService', () => {
  let service: CarsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarsService],
    }).compile();

    service = module.get<CarsService>(CarsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and return a new car', async () => {
      const dto = { make: 'Toyota', model: 'Corolla', year: 2020 };
      const result = await service.create(dto);
      expect(result).toBeDefined();
      expect(result.make).toBe('Toyota');
    });
  });

  describe('findAll', () => {
    it('should return an array of cars', async () => {
      const result = await service.findAll();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('findOne', () => {
    it('should return a single car by ID', async () => {
      const carId = 1;
      const result = await service.findOne(carId);
      expect(result).toBeDefined();
      expect(result.id).toBe(carId);
    });
  });

  describe('update', () => {
    it('should update a car and return the updated object', async () => {
      const carId = 1;
      const dto = { model: 'Camry' };
      const result = await service.update(carId, dto);
      expect(result).toBeDefined();
      expect(result.model).toBe('Camry');
    });
  });

  describe('remove', () => {
    it('should remove a car and return something', async () => {
      const carId = 1;
      const result = await service.remove(carId);
      expect(result).toBeDefined();
    });
  });
});
