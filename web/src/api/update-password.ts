import { api } from '@/lib/axios';

interface UpdatePassword {
  password: string;
  token: string;
}

export async function updatePassword({
  password,
  token,
}: UpdatePassword): Promise<void> {
  await api.post(`/reset-password/${token}`, {
    password,
  });

  return;
}
