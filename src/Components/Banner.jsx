"use client";

import Image from "next/image";
import { Button, Chip } from "@heroui/react";
import {
  Play,
  ArrowRight,
  Star
} from "lucide-react";
import Link from "next/link";

const tags = [
  "Personal Training",
  "Strength",
  "Group Classes",
  "Swimming",
  "Cardio Equipment",
  "Functional Workouts"
];

export default function Banner() {
  return (
    <section className="min-h-screen bg-[#3b221a] px-6 py-8">
      <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[45px] bg-[#1a0f0b] py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#ff5b24_0%,transparent_60%)] opacity-40" />
        <div className="grid lg:grid-cols-2 min-h-screen">
          <div className="flex flex-col justify-center px-10 lg:px-16 z-10">
            <h1 className="text-6xl lg:text-8xl font-black leading-none text-white">
              Push Your
              <br />
              Limits with Us
            </h1>
            <p className="mt-8 max-w-md text-gray-300 text-lg">
              From beginner to advanced, experience workouts designed to help you achieve peak performance and exceed your fitness goals.
            </p>
            <div className="flex items-center gap-5 mt-10">
              <Button
                radius="full"
                size="lg"
                className="bg-orange-500 px-8 text-white"
                endContent={<ArrowRight size={18} />}
              >
                Join Now
              </Button>

              <Link href="/classes">
                <Button
                  variant="tertiary"
                  startContent={
                    <div className="h-10 w-10 rounded-full bg-orange-500 flex items-center justify-center">
                      <Play
                        size={18}
                        fill="white"
                      />
                    </div>
                  }
                  className="text-white"
                >
                  Explore Classes
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {tags.map(tag=>(
                <Chip
                  key={tag}
                  radius="full"
                  variant="bordered"
                  className="border-[#8a5c44] text-gray-300 py-5 px-2"
                >
                  {tag}
                </Chip>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center items-end">
            <Image
              src="/Banner.png"
              alt="Banner Image"
              fill
              priority
              className="object-cover pr-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}