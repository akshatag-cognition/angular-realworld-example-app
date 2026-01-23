import apiClient from './client';
import { Comment, CommentResponse, CommentsResponse } from '../types';

export const commentsApi = {
  async getAll(slug: string): Promise<Comment[]> {
    const response = await apiClient.get<CommentsResponse>(`/articles/${slug}/comments`);
    return response.data.comments;
  },

  async add(slug: string, body: string): Promise<Comment> {
    const response = await apiClient.post<CommentResponse>(`/articles/${slug}/comments`, { comment: { body } });
    return response.data.comment;
  },

  async delete(slug: string, commentId: number): Promise<void> {
    await apiClient.delete(`/articles/${slug}/comments/${commentId}`);
  },
};
