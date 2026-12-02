import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

const Destination = () => {
      return (
            <main className="py-29.5 flex flex-col flex-1 items-start justify-center gap-10 bg-[url(/assets/destination/background-destination-desktop.jpg)] bg-cover bg-center bg-no-repeat bg-fixed">
                  <div className="w-300 mx-auto mt-30">
                        <h1 className="heading-five space-x-4">
                              <span className="font-bold">01</span>
                              <span className="text-white">
                                    Pick your destination
                              </span>
                        </h1>
                        <Tabs
                              defaultValue="moon"
                              className="w-full items-end gap-13.5 mt-20"
                        >
                              <TabsList
                                    variant="line"
                                    className={"items-end gap-8.75 nav-text"}
                              >
                                    {/* moon */}
                                    <TabsTrigger
                                          value="moon"
                                          className={
                                                "focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    >
                                          Moon
                                    </TabsTrigger>
                                    {/* mars */}
                                    <TabsTrigger
                                          value="mars"
                                          className={
                                                "focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    >
                                          Mars
                                    </TabsTrigger>
                                    {/* europa */}
                                    <TabsTrigger
                                          value="europa"
                                          className={
                                                "focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    >
                                          Europa
                                    </TabsTrigger>
                                    {/* titan */}
                                    <TabsTrigger
                                          value="titan"
                                          className={
                                                "focus-visible:ring-0 focus-visible:border-none focus-visible:outline-none border-none cursor-pointer"
                                          }
                                    >
                                          Titan
                                    </TabsTrigger>
                              </TabsList>
                              {/* moon */}
                              <TabsContent
                                    value="moon"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <Image
                                          src={
                                                "/assets/destination/image-moon.webp"
                                          }
                                          width={445}
                                          height={445}
                                          alt="moon image"
                                    />
                                    <div className="space-y-13.5">
                                          <h1 className="heading-two mb-0">
                                                Moon
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                See our planet as you’ve never
                                                seen it before. A perfect
                                                relaxing trip away to help
                                                regain perspective and come back
                                                refreshed. While you’re there,
                                                take in some history by visiting
                                                the Luna 2 and Apollo 11 landing
                                                sites.
                                          </p>
                                          <Separator
                                                className={"w-111! bg-gray-600"}
                                          />
                                          <div className="flex items-start justify-between">
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            AVG. DISTANCE
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            384,400 km
                                                      </h2>
                                                </div>
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            Est. travel time
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            3 days
                                                      </h2>
                                                </div>
                                          </div>
                                    </div>
                              </TabsContent>
                              {/* mars */}
                              <TabsContent
                                    value="mars"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <Image
                                          src={
                                                "/assets/destination/image-mars.webp"
                                          }
                                          width={445}
                                          height={445}
                                          alt="mars image"
                                    />
                                    <div className="space-y-13.5">
                                          <h1 className="heading-two mb-0">
                                                Mars
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                Don’t forget to pack your hiking
                                                boots. You’ll need them to
                                                tackle Olympus Mons, the tallest
                                                planetary mountain in our solar
                                                system. It’s two and a half
                                                times the size of Everest!
                                          </p>
                                          <Separator
                                                className={"w-111! bg-gray-600"}
                                          />
                                          <div className="flex items-start justify-between">
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            AVG. DISTANCE
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            225 MIL. km
                                                      </h2>
                                                </div>
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            Est. travel time
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            9 months
                                                      </h2>
                                                </div>
                                          </div>
                                    </div>
                              </TabsContent>
                              {/* europa */}
                              <TabsContent
                                    value="europa"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <Image
                                          src={
                                                "/assets/destination/image-europa.webp"
                                          }
                                          width={445}
                                          height={445}
                                          alt="europa image"
                                    />
                                    <div className="space-y-13.5">
                                          <h1 className="heading-two mb-0">
                                                Europa
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                The smallest of the four
                                                Galilean moons orbiting Jupiter,
                                                Europa is a winter lover’s
                                                dream. With an icy surface, it’s
                                                perfect for a bit of ice
                                                skating, curling, hockey, or
                                                simple relaxation in your snug
                                                wintery cabin.
                                          </p>
                                          <Separator
                                                className={"w-111! bg-gray-600"}
                                          />
                                          <div className="flex items-start justify-between">
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            AVG. DISTANCE
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            628 MIL. km
                                                      </h2>
                                                </div>
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            Est. travel time
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            3 years
                                                      </h2>
                                                </div>
                                          </div>
                                    </div>
                              </TabsContent>
                              {/* titan */}
                              <TabsContent
                                    value="titan"
                                    className={
                                          "w-full flex items-center justify-between"
                                    }
                              >
                                    <Image
                                          src={
                                                "/assets/destination/image-titan.webp"
                                          }
                                          width={445}
                                          height={445}
                                          alt="titan image"
                                    />
                                    <div className="space-y-13.5">
                                          <h1 className="heading-two mb-0">
                                                Titan
                                          </h1>
                                          <p className="w-111 body-text text-justify leading-8 tracking-wider">
                                                The only moon known to have a
                                                dense atmosphere other than
                                                Earth, Titan is a home away from
                                                home (just a few hundred degrees
                                                colder!). As a bonus, you get
                                                striking views of the Rings of
                                                Saturn.
                                          </p>
                                          <Separator
                                                className={"w-111! bg-gray-600"}
                                          />
                                          <div className="flex items-start justify-between">
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            AVG. DISTANCE
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            1.6 BIL. km
                                                      </h2>
                                                </div>
                                                <div className="flex flex-col items-start gap-1">
                                                      <h4 className="subheading-two">
                                                            Est. travel time
                                                      </h4>
                                                      <h2 className="heading-five">
                                                            7 years
                                                      </h2>
                                                </div>
                                          </div>
                                    </div>
                              </TabsContent>
                        </Tabs>
                  </div>
            </main>
      );
};

export default Destination;
