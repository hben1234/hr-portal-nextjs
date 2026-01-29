"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

function Signin() {
  const router = useRouter();
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="absolute top-0 left-0 p-4 flex items-center">
        <Image src="/assets/um5_logo.png" alt="Logo" width={60} height={60} />
        <span className="ml-2 text-sm font-semibold text-[#004b87]">
          Faculté des Sciences Juridiques, Economiques et Sociales - Souissi
        </span>
        <nav className="bg-white shadow-md border-b border-[#004b87]"></nav>
      </div>

      <div className="bg-white shadow-xl border rounded-lg overflow-hidden max-w-4xl w-full mx-4">
        <div className="relative flex flex-col md:flex-row">
          <div className="hidden md:flex items-center justify-center bg-blue-50 p-8 w-1/2">
            <Image
              src="/assets/new-right.jpg"
              alt="Illustration"
              width={480}
              height={480}
            />
          </div>

          <div className="flex-1 p-8 md:p-16">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center md:text-left">
              Gestion Profs
            </h2>
            <form className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#004b87] mb-2"
                  placeholder="addresse email"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#004b87] mb-2"
                  placeholder="mot de passe"
                />
              </div>

              <button
                type="submit"
                onClick={(e) => {
                  router.push("/home");
                }}
                className="w-full bg-[#004b87] text-white px-4 py-3 rounded-md hover:bg-sky-500 transition duration-300 "
              >
                Sign In
              </button>
            </form>
            <div className="mt-6 text-center">
              <a href="#" className="text-sm text-blue-400 hover:underline ">
                mot de passe oublié?
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Signin;
