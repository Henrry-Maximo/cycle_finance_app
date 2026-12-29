import { api } from '@/lib/axios';

interface RegisterCategoryBody {
  title: string;
  description?: string;
}

export async function registerCategory({
  title,
  description,
}: RegisterCategoryBody) {
  await api.post('/categories', {
    title,
    description,
  });

  return;
}
