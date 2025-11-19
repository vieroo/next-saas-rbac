import { z } from 'zod';
import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { auth } from '@/http/middlewares/auth';
import { getUserPermissions } from '@/utils/get-user-permissions';
import { UnauthorizedError } from '../_error/unauthorized-error';
import { prisma } from '@/lib/prisma';

export async function getOrganizationBilling(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .get(
      '/organizations/:slug/billing',
      {
        schema: {
          tags: ['Organizations'],
          summary: 'Get billing information from organization',
          security: [{ bearerAuth: [] }],
          params: z.object({
            slug: z.string(),
          }),
          response: {
            200: z.object({
              billing: z.object({
                seats: z.object({
                  ammount: z.number(),
                  unit: z.number(),
                  price: z.number(),
                }),
                projects: z.object({
                  ammount: z.number(),
                  unit: z.number(),
                  price: z.number(),
                }),
                total: z.number(),
              }),
            }),
          },
        },
      },
      async (request) => {
        const { slug } = request.params;
        const userId = await request.getCurrentUserId();
        const { organization, membership } =
          await request.getUserMembership(slug);

        const { cannot } = getUserPermissions(userId, membership.role);

        if (cannot('get', 'Billing')) {
          throw new UnauthorizedError(
            `You're not allowed to get billing information from this organization.`
          );
        }

        const [ammountOfMembers, ammountOfProjects] = await Promise.all([
          prisma.member.count({
            where: {
              organizationId: organization.id,
              role: { not: 'BILLING' },
            },
          }),

          prisma.project.count({
            where: {
              organizationId: organization.id,
            },
          }),
        ]);

        return {
          billing: {
            seats: {
              ammount: ammountOfMembers,
              unit: 10,
              price: ammountOfMembers * 10,
            },
            projects: {
              ammount: ammountOfProjects,
              unit: 20,
              price: ammountOfProjects * 20,
            },
            total: ammountOfMembers * 10 + ammountOfProjects * 20,
          },
        };
      }
    );
}
