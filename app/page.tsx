import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full px-4 mt-6 flex justify-center">
      <div className="
        w-full max-w-md 
        bg-gradient-to-r from-blue-500 to-indigo-600 
        text-white 
        rounded-2xl 
        shadow-lg 
        p-5 sm:p-6
      ">

        {/* Title */}
        <h2 className="text-lg sm:text-xl font-bold mb-2 leading-snug">
          🚀 Todo App bilan samaradorlikni oshir!
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-blue-100 mb-4">
          Vazifalaringni boshqar, kuningni rejalashtir va maqsadlaringga tezroq erish.
        </p>

        {/* Button */}
        <Link href="/register">
          <button className="
            w-full 
            bg-white text-blue-600 
            font-semibold 
            py-2.5 sm:py-3 
            rounded-xl 
            hover:bg-gray-100 
            active:scale-95 
            transition
          ">
            Ro‘yxatdan o‘tish
          </button>
        </Link>

      </div>
    </div>
  );
}