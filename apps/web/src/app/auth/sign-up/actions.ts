'use server';

import { z } from 'zod';
import { HTTPError } from 'ky';
import { signUp } from '@/http/sign-up';

const singUpSchema = z
  .object({
    name: z.string().refine((value) => value.split('').length > 1, {
      message: 'Please, enter your full name.',
    }),
    email: z.email({ error: 'Please, provide valid e-mail address.' }),
    password: z
      .string()
      .min(6, { error: 'Password should have at least 6 characters.' }),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match.",
    path: ['confirm_password'],
  });

export async function signUpAction(data: FormData) {
  const result = singUpSchema.safeParse(Object.fromEntries(data));

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    return {
      success: false,
      message: null,
      errors,
    };
  }

  const { name, email, password } = result.data;

  try {
    await signUp({
      name,
      email,
      password,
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
