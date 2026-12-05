"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Image from "next/image";
const Technology = () => {
      const pagination = {
            clickable: true,
            renderBullet: function (index, className) {
                  return (
                        '<span class="' +
                        className +
                        '">' +
                        (index + 1) +
                        "</span>"
                  );
            },
      };
      return (
            <main className="py-45 flex flex-col flex-1 items-start justify-center gap-10 bg-[url(/assets/technology/background-technology-desktop.jpg)] bg-cover bg-center bg-no-repeat bg-fixed">
                  <div className="w-7xl mx-auto">
                        <h1 className="heading-five space-x-3">
                              <span>03</span>
                              <span className="text-white">
                                    SPACE LAUNCH 101
                              </span>
                        </h1>
                        <Swiper
                              pagination={pagination}
                              modules={[Pagination]}
                              className="technology-swiper w-full h-fit my-25 p-5"
                        >
                              {/* slider 1 */}
                              <SwiperSlide className="flex! items-center! justify-between!">
                                    <div className="ml-40">
                                          <h2 className="body-text">
                                                THE TERMINOLOGY…
                                          </h2>
                                          <h1 className="heading-three">
                                                LAUNCH VEHICLE
                                          </h1>
                                          <p className="body-text w-111">
                                                A launch vehicle or carrier
                                                rocket is a rocket-propelled
                                                vehicle used to carry a payload
                                                from Earth's surface to space,
                                                usually to Earth orbit or
                                                beyond. Our WEB-X carrier rocket
                                                is the most powerful in
                                                operation. Standing 150 metres
                                                tall, it's quite an
                                                awe-inspiring sight on the
                                                launch pad!
                                          </p>
                                    </div>
                                    <figure className="w-125 h-131.75">
                                          <Image
                                                src={
                                                      "/assets/technology/image-launch-vehicle-portrait.jpg"
                                                }
                                                width={100}
                                                height={100}
                                                alt="launch vehicle image"
                                                className="w-full h-full object-cover"
                                          />
                                    </figure>
                              </SwiperSlide>
                              {/* slider 2 */}
                              <SwiperSlide className="flex! items-center! justify-between!">
                                    <div className="ml-40">
                                          <h2 className="body-text">
                                                THE TERMINOLOGY…
                                          </h2>
                                          <h1 className="heading-three">
                                                SPACEPORT
                                          </h1>
                                          <p className="body-text w-111">
                                                A spaceport or cosmodrome is a
                                                site for launching (or
                                                receiving) spacecraft, by
                                                analogy to the seaport for ships
                                                or airport for aircraft. Based
                                                in the famous Cape Canaveral,
                                                our spaceport is ideally
                                                situated to take advantage of
                                                the Earth’s rotation for launch.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-131.75">
                                          <Image
                                                src={
                                                      "/assets/technology/image-spaceport-portrait.jpg"
                                                }
                                                width={100}
                                                height={100}
                                                alt="spaceport image"
                                                className="w-full h-full object-cover"
                                          />
                                    </figure>
                              </SwiperSlide>
                              {/* slider 3 */}
                              <SwiperSlide className="flex! items-center! justify-between!">
                                    <div className="ml-40">
                                          <h2 className="body-text">
                                                THE TERMINOLOGY…
                                          </h2>
                                          <h1 className="heading-three">
                                                SPACE CAPSULE
                                          </h1>
                                          <p className="body-text w-111">
                                                A space capsule is an
                                                often-crewed spacecraft that
                                                uses a blunt-body reentry
                                                capsule to reenter the Earth's
                                                atmosphere without wings. Our
                                                capsule is where you'll spend
                                                your time during the flight. It
                                                includes a space gym, cinema,
                                                and plenty of other activities
                                                to keep you entertained.
                                          </p>
                                    </div>
                                    <figure className="w-125 h-131.75">
                                          <Image
                                                src={
                                                      "/assets/technology/image-space-capsule-portrait.jpg"
                                                }
                                                width={100}
                                                height={100}
                                                alt="space capsule image"
                                                className="w-full h-full object-cover"
                                          />
                                    </figure>
                              </SwiperSlide>
                        </Swiper>
                  </div>
            </main>
      );
};

export default Technology;
