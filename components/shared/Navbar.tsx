"use client";

import Link from "next/link";
import {
  BellIcon,
  ChevronDownIcon,
  CircleHelpIcon,
  LayoutDashboard,
  LogOutIcon,
  MenuIcon,
  Newspaper,
  SettingsIcon,
  UserIcon,
  UserPlus,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import { logout } from "@/service/logout";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
  { label: "News", href: "/news" },
  { label: "Premium", href: "/premium" },
];

const accountItems = [
  { label: "Profile", icon: UserIcon, action: "profile" },
  { label: "Subscribe", icon: UserPlus, action: "subscribe" },
  { label: "Dashboard", icon: LayoutDashboard, action: "dashboard" },
  { label: "Settings", icon: SettingsIcon, action: "settings" },
];
type IUser = {
  success: boolean;
  message: string;
  data: {
    profile: {
      id: string;
      name: string;
      email: string;
      activeStatus: string;
      role: string;
      createdAt: string;
      updatedAt: string;
      profile: {
        id: string;
        profilePhoto: string;
        bio: string | null;
        userId: string;
        createdAt: string;
        updatedAt: string;
      };
    };
  };
};

type NavbarProps = {
  user: IUser;
};

function UserMenu({ user }: { user: IUser }) {
  const router = useRouter();

  const handleUserMenuAction = async (action: string) => {
    if (action === "subscribe") {
      router.push("/payment");
      return;
    }
    if (action === "dashboard") {
      const userRole = user?.data?.profile?.role;
      if (userRole === "USER") {
        router.push("/dashboard");
      } else if (userRole === "AUTHOR") {
        router.push("/author-dashboard");
      } else if (userRole === "ADMIN") {
        router.push("/admin-dashboard");
      }
      return;
    }
    if (action === "logout") {
      await logout();
      toast.success("Logged out successfully!");
      router.push("/login");
    }
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-auto gap-2 px-2 py-1.5 cursor-pointer hover:bg-transparent"
          aria-label="Open user menu"
        >
          <Avatar>
            <AvatarFallback>
              {user?.data?.profile?.profile?.profilePhoto ? (
                <Image
                  src={
                    user.data.profile.profile.profilePhoto.startsWith("http")
                      ? user.data.profile.profile.profilePhoto
                      : `https://${user.data.profile.profile.profilePhoto}`
                  }
                  alt="User Profile"
                  height={32}
                  width={32}
                  className="rounded-full"
                  unoptimized
                />
              ) : (
                "AC"
              )}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-medium leading-none">
              {user?.data?.profile?.name || "Anonymous"}
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {user?.data?.profile?.email || "No email provided"}
            </span>
          </span>
          <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          {accountItems.map((item) => (
            <DropdownMenuItem
              onClick={() => handleUserMenuAction(item.action)}
              key={item.label}
            >
              <item.icon aria-hidden="true" />
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <CircleHelpIcon aria-hidden="true" />
            Help & support
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => handleUserMenuAction("logout")}
            variant="destructive"
          >
            <LogOutIcon aria-hidden="true" />
            log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteHeader({ user }: NavbarProps) {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-green-700"
          aria-label="NextJs Press"
        >
          NextJs Press
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          {user.success ? (
            <UserMenu user={user} />
          ) : (
            <Link href={"/login"}>
              <Button>login</Button>
            </Link>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <MenuIcon aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
                <SheetDescription>Explore nextJS press</SheetDescription>
              </SheetHeader>
              <nav
                className="flex flex-col gap-1 px-4"
                aria-label="Mobile navigation"
              >
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    variant="ghost"
                    asChild
                    className="justify-start"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
