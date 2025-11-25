import { api } from './http-client';
import { cookies } from 'next/headers';

interface GetOrganizationsResponse {
  organizations: {
    id: string;
    name: string;
    slug: string;
    avatarUrl: string | null;
  }[];
}

export async function getOrganizations() {
  try {
    if (typeof window === 'undefined') {
      const token = (await cookies()).get('token')?.value;

      const res = await fetch('http://localhost:3333/organizations', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(`Failed to fetch profile: ${res.status} ${err}`);
      }

      const result = (await res.json()) as GetOrganizationsResponse;

      return result;
    }

    const result = await api
      .get('organizations')
      .json<GetOrganizationsResponse>();

    return result;
  } catch (error) {
    throw error;
  }
}
