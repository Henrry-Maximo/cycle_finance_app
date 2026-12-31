import { api } from '@/lib/axios';

export async function deleteCategoryUser(id: string) {
  await api.delete(`/categories/${id}`);

  return;
}
