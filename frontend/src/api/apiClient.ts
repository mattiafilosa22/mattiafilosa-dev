import { GraphQLClient } from 'graphql-request';

const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'http://localhost:8080/graphql';

export const apiClient = new GraphQLClient(endpoint);

export const fetchAPI = async <TResponse>(query: string, variables: Record<string, unknown> = {}): Promise<TResponse> => {
  try {
    return await apiClient.request<TResponse>(query, variables);
  } catch (error) {
    console.error('Error fetching from WordPress:', error);
    throw error;
  }
};
