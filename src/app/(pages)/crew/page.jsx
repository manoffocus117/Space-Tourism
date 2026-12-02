import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

const page = () => {
      return (
            <main className="s-screen pt-50 flex flex-col items-start justify-center bg-[url(/assets/crew/background-crew-desktop.jpg)] bg-cover bg-center bg-no-repeat bg-fixed">
                  <div className="w-300 mx-auto">
                        <h1 className="heading-five space-x-4">
                              <span className="font-bold">02</span>
                              <span className="text-white">Meet your crew</span>
                        </h1>
                        <Tabs defaultValue="tab-1" className="w-full relative">
                              {/* tab 1 */}
                              <TabsContent
                                    value="tab-1"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <div className="space-y-13.5">
                                          <h2 className="heading-four text-[#D0D6F9] mb-0">
                                                Commander
                                          </h2>
                                          <h1 className="heading-three mb-0">
                                                Douglas Hurley
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                Douglas Gerald Hurley is an
                                                American engineer, former Marine
                                                Corps pilot and former NASA
                                                astronaut. He launched into
                                                space for the third time as
                                                commander of Crew Dragon Demo-2.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-150">
                                          <Image
                                                src={
                                                      "/assets/crew/image-douglas-hurley.webp"
                                                }
                                                width={100}
                                                height={100}
                                                alt="image douglas hurley"
                                                className="w-full h-full object-contain"
                                          />
                                    </figure>
                              </TabsContent>

                              {/* tab 2 */}
                              <TabsContent
                                    value="tab-2"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <div className="space-y-13.5">
                                          <h2 className="heading-four text-[#D0D6F9] mb-0">
                                                Mission Specialist
                                          </h2>
                                          <h1 className="heading-three mb-0">
                                                MARK SHUTTLEWORTH
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                Mark Richard Shuttleworth is the
                                                founder and CEO of Canonical,
                                                the company behind the
                                                Linux-based Ubuntu operating
                                                system. Shuttleworth became the
                                                first South African to travel to
                                                space as a space tourist.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-150">
                                          <Image
                                                src={
                                                      "/assets/crew/image-mark-shuttleworth.webp"
                                                }
                                                width={100}
                                                height={100}
                                                alt="image mark shuttleworth"
                                                className="w-full h-full object-contain"
                                          />
                                    </figure>
                              </TabsContent>

                              {/* tab 3 */}
                              <TabsContent
                                    value="tab-3"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <div className="space-y-13.5">
                                          <h2 className="heading-four text-[#D0D6F9] mb-0">
                                                PILOT
                                          </h2>
                                          <h1 className="heading-three mb-0">
                                                Victor Glover
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                Pilot on the first operational
                                                flight of the SpaceX Crew Dragon
                                                to the International Space
                                                Station. Glover is a commander
                                                in the U.S. Navy where he pilots
                                                an F/A-18.He was a crew member
                                                of Expedition 64, and served as
                                                a station systems flight
                                                engineer.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-150">
                                          <Image
                                                src={
                                                      "/assets/crew/image-victor-glover.webp"
                                                }
                                                width={100}
                                                height={100}
                                                alt="image victor glover"
                                                className="w-full h-full object-contain"
                                          />
                                    </figure>
                              </TabsContent>

                              {/* tab 4 */}
                              <TabsContent
                                    value="tab-4"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <div className="space-y-13.5">
                                          <h2 className="heading-four text-[#D0D6F9] mb-0">
                                                Flight Engineer
                                          </h2>
                                          <h1 className="heading-three mb-0">
                                                Anousheh Ansari
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                Anousheh Ansari is an Iranian
                                                American engineer and co-founder
                                                of Prodea Systems. Ansari was
                                                the fourth self-funded space
                                                tourist, the first self-funded
                                                woman to fly to the ISS, and the
                                                first Iranian in space.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-150">
                                          <Image
                                                src={
                                                      "/assets/crew/image-anousheh-ansari.webp"
                                                }
                                                width={100}
                                                height={100}
                                                alt="image anousheh ansari"
                                                className="w-full h-full object-contain"
                                          />
                                    </figure>
                              </TabsContent>

                              <TabsList
                                    className={
                                          "items-end gap-8.75 nav-text bg-transparent absolute bottom-15"
                                    }
                              >
                                    {/* tab 1 */}
                                    <TabsTrigger
                                          value="tab-1"
                                          className={
                                                "data-active:bg-white h-3.75 w-3.75  bg-gray-500 focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    ></TabsTrigger>
                                    {/* tab 2 */}
                                    <TabsTrigger
                                          value="tab-2"
                                          className={
                                                "data-active:bg-white h-3.75 w-3.75  bg-gray-500 focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    ></TabsTrigger>
                                    {/* tab 3 */}
                                    <TabsTrigger
                                          value="tab-3"
                                          className={
                                                "data-active:bg-white h-3.75 w-3.75  bg-gray-500 focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    ></TabsTrigger>
                                    {/* tab-4 */}
                                    <TabsTrigger
                                          value="tab-4"
                                          className={
                                                "data-active:bg-white h-3.75 w-3.75  bg-gray-500 focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    ></TabsTrigger>
                              </TabsList>
                        </Tabs>
                  </div>
            </main>
      );
};

export default page;
