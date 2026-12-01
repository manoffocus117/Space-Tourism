import {
      NavigationMenu,
      NavigationMenuItem,
      NavigationMenuLink,
      NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const Navbar = () => {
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
                              <NavigationMenuItem>
                                    <Link href={"/"} className="space-x-2.5">
                                          <span className="font-bold">00</span>
                                          <span>Home</span>
                                    </Link>
                              </NavigationMenuItem>
                              <NavigationMenuItem>
                                    <Link
                                          href={"/destination"}
                                          className="space-x-2.5"
                                    >
                                          <span className="font-bold">01</span>
                                          <span>DESTINATION</span>
                                    </Link>
                              </NavigationMenuItem>
                              <NavigationMenuItem>
                                    <Link
                                          href={"/crew"}
                                          className="space-x-2.5"
                                    >
                                          <span className="font-bold">02</span>
                                          <span>CREW</span>
                                    </Link>
                              </NavigationMenuItem>
                              <NavigationMenuItem>
                                    <Link
                                          href={"/technology"}
                                          className="space-x-2.5"
                                    >
                                          <span className="font-bold">03</span>
                                          <span>TECHNOLOGY</span>
                                    </Link>
                              </NavigationMenuItem>
                        </NavigationMenuList>
                  </NavigationMenu>
            </header>
      );
};

export default Navbar;
