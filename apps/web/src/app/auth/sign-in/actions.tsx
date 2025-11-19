'use server';

import { z } from 'zod';
import { signInWithPassword } from '@/http/sign-in-with-password';
import { HTTPError } from 'ky';
import { cookies } from 'next/headers';

const signInSchema = z.object({
  email: z.email({ error: 'Please, provide valid e-mail address.' }),
  password: z.string().min(1, { error: 'Please, provide your password.' }),
});

export async function signInWithEmailAndPassword(data: FormData) {
  const result = signInSchema.safeParse(Object.fromEntries(data));

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    return {
      success: false,
      message: null,
      errors,
    };
  }

  const { email, password } = result.data;

  try {
    const { token } = await signInWithPassword({
      email,
      password,
    });

    (await cookies()).set('token', token, {
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  } catch (error) {
    if (error instanceof HTTPError) {
      const { message } = await error.response.json();

      return {
        success: false,
        message,
        errors: null,
      };
    }

    console.error(error);
    return {
      success: false,
      message: 'Something went wrong. Please, try again later.',
      errors: null,
    };
  }
  return {
    success: true,
    message: null,
    errors: null,
  };
}
