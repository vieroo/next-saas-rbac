import {
  createMongoAbility,
  type CreateAbility,
  type MongoAbility,
  AbilityBuilder,
} from '@casl/ability';

import { z } from 'zod';
import type { User } from './src/models/user';
import { permissions } from './src/permissions';
import { userSubject } from './src/subjects/user';
import { projectSubject } from './src/subjects/project';
import { organizationSubject } from './src/subjects/organization';
import { inviteSubject } from './src/subjects/invite';
import { billingSubject } from './src/subjects/billing';

export * from './src/models/user';
export * from './src/models/organization';
export * from './src/models/project';
export * from './src/roles';

const appAbilitiesSchema = z.union([
  userSubject,
  projectSubject,
  organizationSubject,
  inviteSubject,
  billingSubject,

  z.tuple([z.literal('manage'), z.literal('all')]),
]);

type AppAbilities = z.infer<typeof appAbilitiesSchema>;

export type AppAbility = MongoAbility<AppAbilities>;
export const createAppAbility = createMongoAbility as CreateAbility<AppAbility>;

export function defineAbilityFor(user: User) {
  const builder = new AbilityBuilder(createAppAbility);

  if (typeof permissions[user.role] !== 'function') {
    throw new Error(`Permissions for role ${user.role} not found.`);
  }

  permissions[user.role](user, builder);

  const ability = builder.build({
    detectSubjectType(subject) {
      return subject.__typename;
    },
  });

  ability.can = ability.can.bind(ability);
  ability.cannot = ability.cannot.bind(ability);

  return ability;
}
