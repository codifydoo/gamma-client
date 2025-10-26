import { AxiosInstance } from 'axios';
import { HealthCheckResponse } from '../types/health';
import { HealthCheckResponseSchema } from '../z/health';

export class HealthClient {
  constructor(
    private readonly http: AxiosInstance
  ) {}

  /**
   * Check the health status of the Gamma API
   * @returns Promise<HealthCheckResponse> - Health check response
   */
  async check(): Promise<HealthCheckResponse> {
    try {
      const response = await this.http.get('/health');
      const validatedData = HealthCheckResponseSchema.parse(response.data);
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Health check failed: ${error.message}`);
      }
      throw error;
    }
  }
}
