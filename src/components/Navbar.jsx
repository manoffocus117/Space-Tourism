"use client";

import {
      NavigationMenu,
      NavigationMenuItem,
      NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
      { index: "00", name: "Home", href: "/" },
      { index: "01", name: "Destination", href: "/destination" },
      { index: "02", name: "Crew", href: "/crew" },
      { index: "03", name: "Technology", href: "/technology" },
];

const Navbar = () => {
      const pathname = usePathname();

      // "/" should only match exactly; others match nested routes too
      const isActive = (href) =>
            href === "/" ? pathname === "/" : pathname.startsWith(href);

      return (
            <header className="w-full fixed top-10 z-50">
                  <NavigationMenu className="w-360 mx-auto nav-text relative top-15 flex items-center justify-between">
                        <Link href="/">
                              <Image
                                    src="/assets/shared/logo.svg"
                                    alt="Company logo"
                                    width={40}
                                    height={40}
                                    priority
                              />
                        </Link>
                        <Separator
                              className={"absolute left-25 z-50 bg-gray-600"}
                        />
                        <NavigationMenuList
                              className={
                                    "absolute -top-12.25 -right-41.25 gap-12 bg-white/10 backdrop-blur-md py-9.5 pl-30.75 pr-41.25"
                              }
                        >
                              {links.map((link) => {
                                    const active = isActive(link.href);

                                    return (
                                          <NavigationMenuItem key={link.index}>
                                                <Link
                                                      href={link.href}
                                                      aria-current={
                                                            active
                                                                  ? "page"
                                                                  : undefined
                                                      }
                                                      className="group/link relative block py-9.5 -my-9.5 space-x-2.5 uppercase tracking-[0.2em]"
                                                >
                                                      <span className="font-bold">
                                                            {link.index}
                                                      </span>
                                                      <span>{link.name}</span>

                                                      <span
                                                            aria-hidden
                                                            className={cn(
                                                                  "absolute inset-x-0 bottom-0 h-0.75 transition-colors duration-200",
                                                                  active
                                                                        ? "bg-white"
                                                                        : "bg-transparent group-hover/link:bg-white/50",
                                                            )}
                                                      />
                                                </Link>
                                          </NavigationMenuItem>
                                    );
                              })}
                        </NavigationMenuList>
                  </NavigationMenu>
            </header>
      );
};

export default Navbar;
