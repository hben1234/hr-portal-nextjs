import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { buttonVariants } from "./button";
import { UserAuthForm } from "@/components/UserAuthForm";

export const metadata: Metadata = {
  title: "Authentication",
  description: "Authentication forms built using the components.",
};

export default function SigninToo() {

  return (
    <>
      <div className="container relative hidden h-[800px] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/assets/5.JPG"
              alt="Background Image"
              style={{ objectFit: "contain" }} 
              fill
            />
          </div>
          <div className="relative z-20 flex items-center text-lg font-medium">
            <Image
              src="/assets/um5_logo.png"
              alt="Logo"
              width={60}
              height={60}
            />
            <span className="ml-2 text-sm font-semibold text-[#004b87]">
              Faculté des Sciences Juridiques, Economiques et Sociales - Souissi
            </span>
          </div>
        </div>
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center items-center">
            <Image
                src="/assets/logo2.png"
                alt="Logo"
                width={300}
                height={300}
              />
              <h1 className="text-2xl font-semibold text-slate-700 mt-4">Gestion Profs</h1>
            </div>
            <UserAuthForm />
          </div>
        </div>
      </div>
    </>
  );
}