import { fetchAPI } from '@/api/apiClient';
import { Page, PagesResponse } from './_type';

export type GetPagesResponse = Page[];

export const getPages = async (): Promise<GetPagesResponse> => {
  const query = `
    {
      pages {
        nodes {
          title
          slug
          id
        }
      }
    }
  `;
  const data = await fetchAPI<PagesResponse>(query);
  return data.pages.nodes;
};
