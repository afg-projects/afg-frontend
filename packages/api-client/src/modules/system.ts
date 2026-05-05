import { request } from '../request';
import { User, UserQuery, PageResponse, Menu } from '@afg/types';

export const userApi = {
  list(query: UserQuery): Promise<PageResponse<User>> {
    return request.get('/sys/users', { params: query });
  },

  getById(id: number): Promise<User> {
    return request.get(`/sys/users/${id}`);
  },

  create(data: Partial<User>): Promise<User> {
    return request.post('/sys/users', data);
  },

  update(id: number, data: Partial<User>): Promise<User> {
    return request.put(`/sys/users/${id}`, data);
  },

  delete(id: number): Promise<void> {
    return request.delete(`/sys/users/${id}`);
  },
};

export const menuApi = {
  list(): Promise<Menu[]> {
    return request.get('/sys/menus');
  },

  getTree(): Promise<Menu[]> {
    return request.get('/sys/menus/tree');
  },

  getUserMenus(): Promise<Menu[]> {
    return request.get('/sys/menus/user');
  },
};