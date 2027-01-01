import { api } from '@/lib/axios';

export async function deleteExpenseUser(id: string) {
  await api.delete(`/expenses/${id}`);

  return;
}
