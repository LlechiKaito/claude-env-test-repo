import { apiClient } from "@/services/api-client";
import { Todo, CreateTodoRequest } from "@/types/todo";
import { API_PATHS } from "@/constants/api";

export const todoService = {
  list: () => apiClient.get<Todo[]>(API_PATHS.TODOS),
  create: (data: CreateTodoRequest) => apiClient.post<Todo>(API_PATHS.TODOS, data),
  toggle: (id: string) => apiClient.patch<Todo>(`${API_PATHS.TODOS}/${id}/toggle`),
  remove: (id: string) => apiClient.delete(`${API_PATHS.TODOS}/${id}`),
};
