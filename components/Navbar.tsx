import LinksDropdown from "./LinksDropdown";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import ThemeToggle from "./ThemeToggle";
import { Button } from "./ui/button";

function Navbar() {
  return (
    <nav className="bg-muted flex items-center justify-between px-4 py-4 sm:px-16 lg:px-24">
      <div>
        <LinksDropdown />
      </div>

      <div className="flex items-center gap-x-4">
        <ThemeToggle />
        <div className="flex items-center gap-x-4">
          <SignedOut>
            <Button asChild variant="link" className="text-neutral-400">
              <SignInButton />
            </Button>
            <Button asChild variant="link" className="text-neutral-400">
              <SignUpButton />
            </Button>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
