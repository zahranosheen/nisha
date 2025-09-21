import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center text-center p-6">
      {/* ✅ Hero Section */}
      <h1 className="text-5xl font-bold text-blue-800 mb-4">Welcome to Tech World</h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Explore the latest computers, laptops, and accessories designed to make
        your digital experience faster, smarter, and better.
      </p>

      {/* ✅ Computer Image */}
      <Image
        src="/computer.jpg"
        alt="Computer"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mb-10"
      />

      {/* ✅ Features Section */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mt-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Latest Technology</h2>
          <p className="text-gray-600 mt-2">
            Experience cutting-edge processors, graphics, and storage options
            for maximum performance.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Durability</h2>
          <p className="text-gray-600 mt-2">
            Built with strong and reliable components to ensure long-term usage
            without compromise.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-blue-700">Affordable Prices</h2>
          <p className="text-gray-600 mt-2">
            Get high-performance computers at prices that fit your budget.
          </p>
        </div>
      </div>
    </div>
  );
}
