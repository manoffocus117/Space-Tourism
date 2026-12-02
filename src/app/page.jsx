import { Button } from "@/components/ui/button";
import Link from "next/link";

const Home = () => {
      return (
            <main className="py-32.5 flex flex-row flex-1 items-center justify-center bg-[url(/assets/home/background-home-desktop.jpg)] bg-cover bg-center bg-no-repeat bg-fixed">
                  <div className="w-360 mx-auto mt-55 flex flex-row items-end justify-between">
                        <div>
                              <h1 className="heading-five">
                                    SO, YOU WANT TO TRAVEL TO
                              </h1>
                              <h1 className="heading-one">SPACE</h1>
                              <p className="body-text w-111 text-justify leading-8 tracking-wider">
                                    Let’s face it; if you want to go to space,
                                    you might as well genuinely go to outer
                                    space and not hover kind of on the edge of
                                    it. Well sit back, and relax because we’ll
                                    give you a truly out of this world
                                    experience!
                              </p>
                        </div>
                        <div>
                              <Button variant="link" asChild={true}>
                                    <Link
                                          href="/destination"
                                          className="group relative grid place-items-center md:size-68.5"
                                    >
                                          {/* Outer ring: hidden by default, grows in on hover */}
                                          <span className="pointer-events-none absolute inset-[-32.5%] rounded-full bg-white/10 scale-50 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100" />

                                          {/* Main white circle */}
                                          <span className="relative z-10 grid place-items-center size-65 rounded-full bg-white heading-four text-[#0B0D17]">
                                                Explore
                                          </span>
                                    </Link>
                              </Button>
                        </div>
                  </div>
            </main>
      );
};

export default Home;
