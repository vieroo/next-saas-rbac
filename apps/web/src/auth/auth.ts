import { cookies } from 'next/headers';

export async function isAuthenticated(): Promise<boolean> {
  const token = (await cookies()).get('token')?.value;

  return !!token;
}
