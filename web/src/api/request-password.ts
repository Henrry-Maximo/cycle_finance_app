import { api } from '@/lib/axios';

interface RequestPassword {
  email: string;
}

interface RequestPasswordResponse {
  url: string;
}

export async function requestPassword({
  email,
}: RequestPassword): Promise<RequestPasswordResponse> {
  const { data } = await api.post<{ url: string }>('/reset-password/request', {
    email,
  });

  return { url: data.url };
}
