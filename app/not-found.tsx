import Link from "next/link";

function NotFound() {
  return (
    <main className="text-center space-y-6 pt-20">
      <h1 className="text-3xl font-semibold text-stone-300">
        This page could not be found :(
      </h1>
      <Link
        href="/"
        className="hover:bg-accent-700 transition-all duration-300 hover:translate-x-[4%]  hover:translate-y-[4%] rounded-3xl inline-block bg-accent-800 text-stone-300 px-6 py-3 text-lg"
      >
        Go back home
      </Link>
    </main>
  );
}

export default NotFound;
