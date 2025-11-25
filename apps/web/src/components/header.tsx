import { Slash } from 'lucide-react';
import RocketseatIcon from './icons/rocketseat-icon';
import { ProfileButton } from './profile-button';
import { OrganizationSwitcher } from './organization-switcher';

export default function Header() {
  return (
    <div className="mx-auto flex max-w-[1200px] items-center justify-between">
      <div className="flex items-center gap-3">
        <RocketseatIcon className="light:invert size-6" />

        <Slash className="text-border size-3 -rotate-24" />

        <OrganizationSwitcher />
      </div>

      <div className="flex items-center gap-4">
        <ProfileButton />
      </div>
    </div>
  );
}
