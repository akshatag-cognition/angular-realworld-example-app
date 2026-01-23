import apiClient from './client';

interface TagsResponse {
  tags: string[];
}

export const tagsApi = {
  async getAll(): Promise<string[]> {
    const response = await apiClient.get<TagsResponse>('/tags');
    return response.data.tags;
  },
};
