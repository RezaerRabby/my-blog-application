// import Image from "next/image";

// export default function Home() {
//   return (
//     <>

// <h1>peoriut</h1>

//     </>
    
//   );
// }



import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-6">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Become a <span className="text-blue-600">Frontend Developer</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Learn HTML, CSS, JavaScript, React & Next.js and build modern responsive websites.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition">
              View Projects
            </button>
          </div>
        </div>

        {/* Right Image */}
        {/* <div className="flex justify-center">
          <Image
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
            alt="developer"
            width={500}
            height={400}
            className="rounded-2xl shadow-xl"
          />
        </div> */}

      </div>

    </main>
  );
}