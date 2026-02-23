export interface TodoResponseDto {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface CreateTodoRequestDto {
  title: string;
}
