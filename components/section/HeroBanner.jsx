
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Truck,
  ShieldCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#e9e3ff] via-[#e8d2ff] to-[#eebef2]">

      {/* Decorative Background */}
      <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="mx-auto grid min-h-[520px] max-w-[1400px] items-center gap-8 px-5 py-12 sm:px-8 lg:min-h-[460px] lg:grid-cols-2 lg:px-12 lg:py-10">

        {/* Left Content */}
        <div className="z-10 flex flex-col items-start">

          {/* Badge */}
          <span className="mb-5 inline-flex items-center rounded-full border border-white/70 bg-white/60 px-4 py-2 text-xs font-bold text-indigo-800 shadow-sm sm:text-sm">
            New Season Arrivals
          </span>

          {/* Heading */}
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
            Upgrade Your
            <br />
            Style, Everyday
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:text-base">
            Discover the latest collections in fashion,
            electronics, home & more at unbeatable prices.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">

            <Button
              asChild
              className="h-12 rounded-xl bg-gray-950 px-7 text-sm font-semibold text-white hover:bg-gray-800"
            >
              <Link href="/shop">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl border-gray-800 bg-white/40 px-7 text-sm font-semibold text-gray-950 hover:bg-white"
            >
              <Link href="/deals">
                Explore Deals
              </Link>
            </Button>

          </div>

          {/* Benefits */}
          <div className="mt-9 grid w-full max-w-xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-3">

            <div className="flex items-center gap-3">
              <Truck className="h-7 w-7 shrink-0 text-gray-900" />

              <div>
                <h3 className="text-xs font-bold text-gray-950">
                  Free Delivery
                </h3>
                <p className="mt-1 text-[11px] text-gray-600">
                  On orders above ₹999
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 shrink-0 text-gray-900" />

              <div>
                <h3 className="text-xs font-bold text-gray-950">
                  Secure Payment
                </h3>
                <p className="mt-1 text-[11px] text-gray-600">
                  100% safe & secure
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Headphones className="h-7 w-7 shrink-0 text-gray-900" />

              <div>
                <h3 className="text-xs font-bold text-gray-950">
                  24/7 Support
                </h3>
                <p className="mt-1 text-[11px] text-gray-600">
                  Always here to help
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto flex h-[300px] w-full max-w-[540px] items-center justify-center sm:h-[390px] lg:h-[430px]">

          {/* Background Circle */}
          <div className="absolute right-4 top-1/2 h-[270px] w-[270px] -translate-y-1/2 rounded-full bg-purple-400/25 blur-sm sm:h-[350px] sm:w-[350px]" />

          {/* Shopping Image */}
          <div className="relative h-full w-full overflow-hidden rounded-[45%_45%_12%_12%]">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=90"
              alt="Fashion shopping collection"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

        </div>
      </div>

    </section>
  );
}
