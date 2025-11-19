import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

import Image from 'next/image';
import GithubIcon from '@/components/icons/github-icon';

export default function SignUpPage() {
  return (
    <form action="" className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">Name</Label>
        <Input name="name" id="name" />
      </div>

      <div className="space-y-1">
        <Label htmlFor="email">E-mail</Label>
        <Input type="email" name="email" id="email" />
      </div>

      <div className="space-y-1">
        <Label htmlFor="password">Password</Label>
        <Input type="password" name="password" id="password" />
      </div>

      <div className="space-y-1">
        <Label htmlFor="confirm_password">Confirm password</Label>
        <Input type="password" name="confirm_password" id="confirm_password" />
      </div>

      <Button type="submit" className="w-full">
        Create account
      </Button>

      <Button type="submit" variant="link" className="w-full" size="sm" asChild>
        <Link href="/auth/sign-in">Already registered? Sign in </Link>
      </Button>

      <Separator />

      <Button type="submit" variant="outline" className="w-full">
        <GithubIcon className="mr-2 dark:invert" />
        Sign up with Github
      </Button>
    </form>
  );
}
