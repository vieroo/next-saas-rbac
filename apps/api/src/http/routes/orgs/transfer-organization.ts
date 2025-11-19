import { z } from 'zod';
import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { auth } from '@/http/middlewares/auth';
import { prisma } from '@/lib/prisma';
import { BadRequestError } from '../_error/bad-request-error';
import { organizationSchema } from '@saas/auth';
import { UnauthorizedError } from '../_error/unauthorized-error';
import { getUserPermissions } from '@/utils/get-user-permissions';

export async function transferOrganization(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(auth)
    .patch(
      '/organizations/:slug/owner',
      {
        schema: {
          tags: ['Organizations'],
          summary: 'Transfer organization ownership',
          security: [{ bearerAuth: [] }],
          body: z.object({
            transferToUserId: z.string(),
          }),
          params: z.object({
            slug: z.string(),
          }),
          response: {
            204: z.null(),
          },
        },
      },
      async (request, reply) => {
        const { slug } = request.params;

        const userId = await request.getCurrentUserId();
        const { organization, membership } =
          await request.getUserMembership(slug);

        const authOrganization = organizationSchema.parse(organization);

        const { cannot } = getUserPermissions(userId, membership.role);

        if (cannot('transfer_ownership', authOrganization)) {
          throw new UnauthorizedError(
            `You don't have permission to transfer this organization ownership.`
          );
        }

        const { transferToUserId } = request.body;

        const transferToMembership = await prisma.member.findUnique({
          where: {
            organizationId_userId: {
              organizationId: organization.id,
              userId: transferToUserId,
            },
          },
        });

        if (!transferToMembership) {
          throw new BadRequestError(
            'Target user is not a member of this organization.'
          );
        }

        await prisma.$transaction([
          prisma.member.update({
            where: {
              organizationId_userId: {
                organizationId: organization.id,
                userId: transferToUserId,
              },
            },
            data: {
              role: 'ADMIN',
            },
          }),

          prisma.organization.update({
            where: { id: organization.id },
            data: {
              ownerId: transferToUserId,
            },
          }),
        ]);

        return reply.status(204).send();
      }
    );
}
