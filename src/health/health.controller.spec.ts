import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthCheckResult, HealthCheckService, HttpHealthIndicator } from '@nestjs/terminus';

describe('HealthcheckController', () => {
  let controller: HealthController;
  let healthService: jest.Mocked<HealthCheckService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthCheckService,
          useValue: {
            check: jest.fn(),
          },
        },
        {
          provide: HttpHealthIndicator,
          useValue: {
            pingCheck: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
    healthService = module.get(HealthCheckService);
  });

  describe('liveness', () => {
    it('should call health.check with an empty array', async () => {
      const mockResult: HealthCheckResult = {
        status: 'ok',
        details: {},
      };
      healthService.check.mockResolvedValueOnce(mockResult);

      const result = await controller.liveness();

      expect(healthService.check).toHaveBeenCalledWith([]);
      expect(result).toBe(mockResult);
    });
  });
});
