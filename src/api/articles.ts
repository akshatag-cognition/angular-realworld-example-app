import apiClient from './client';
import { Article, ArticleResponse, ArticlesResponse, ArticleListConfig, NewArticle, UpdateArticle } from '../types';

export const articlesApi = {
  async query(config: ArticleListConfig): Promise<ArticlesResponse> {
    const params = new URLSearchParams();

    Object.entries(config.filters).forEach(([key, value]) => {
      if (value !== undefined) {
        params.set(key, String(value));
      }
    });

    const endpoint = config.type === 'feed' ? '/articles/feed' : '/articles';
    const response = await apiClient.get<ArticlesResponse>(endpoint, { params });
    return response.data;
  },

  async get(slug: string): Promise<Article> {
    const response = await apiClient.get<ArticleResponse>(`/articles/${slug}`);
    return response.data.article;
  },

  async create(article: NewArticle): Promise<Article> {
    const response = await apiClient.post<ArticleResponse>('/articles', {
      article,
    });
    return response.data.article;
  },

  async update(slug: string, article: UpdateArticle): Promise<Article> {
    const response = await apiClient.put<ArticleResponse>(`/articles/${slug}`, {
      article,
    });
    return response.data.article;
  },

  async delete(slug: string): Promise<void> {
    await apiClient.delete(`/articles/${slug}`);
  },

  async favorite(slug: string): Promise<Article> {
    const response = await apiClient.post<ArticleResponse>(`/articles/${slug}/favorite`);
    return response.data.article;
  },

  async unfavorite(slug: string): Promise<Article> {
    const response = await apiClient.delete<ArticleResponse>(`/articles/${slug}/favorite`);
    return response.data.article;
  },
};
