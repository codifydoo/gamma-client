import { AxiosInstance } from 'axios';
import { 
  ListEventsRequest, 
  ListEventsResponse, 
  Event
} from '../types/events';
import { Tag } from '../types/tags';
import { 
  ListEventsRequestSchema, 
  ListEventsResponseSchema,
  EventSchema 
} from '../z/events';
import { TagSchema } from '../z/tags';
import { buildOffsetParams } from '../util/pagination';

export class EventsClient {
  constructor(
    private readonly http: AxiosInstance
  ) {}

  /**
   * List all events with optional filtering
   * @param params - Query parameters for filtering events
   * @returns Promise<ListEventsResponse> - List of events
   */
  async list(params?: ListEventsRequest): Promise<ListEventsResponse> {
    const validatedParams = params ? ListEventsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get('/events', { params: queryParams });
      const validatedData = ListEventsResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list events: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get an event by its ID
   * @param id - Event ID
   * @returns Promise<Event> - Event data
   */
  async getById(id: string): Promise<Event> {
            try {
      const response = await this.http.get(`/events/${id}`);
      const validatedData = EventSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get event by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags for an event
   * @param eventId - Event ID
   * @returns Promise<Tag[]> - Event tags
   */
  async getTags(eventId: string): Promise<Tag[]> {
            try {
      const response = await this.http.get(`/events/${eventId}/tags`);
      const validatedData = TagSchema.array().parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tags for event ${eventId}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get an event by its slug
   * @param slug - Event slug
   * @returns Promise<Event> - Event data
   */
  async getBySlug(slug: string): Promise<Event> {
            try {
      const response = await this.http.get(`/events/slug/${slug}`);
      const validatedData = EventSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get event by slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }
}
