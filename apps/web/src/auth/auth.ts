import { getProfile } from '@/http/get-profile';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function isAuthenticated(): Promise<boolean> {
  const token = (await cookies()).get('token')?.value;

  console.log('isAuthenticated token:', token);

  return !!token;
}

export async function auth() {
  const token = (await cookies()).get('token')?.value;

  if (!token) {
    redirect('/auth/sign-in');
  }

  try {
    const { user } = await getProfile();

    return { user };
  } catch (error) {
    console.error('getProfile failed in auth():', error);
  }

  redirect('/api/auth/sign-out');
}
