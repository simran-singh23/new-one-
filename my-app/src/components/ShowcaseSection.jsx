import React from "react";

function ShowcaseSection() {
  return (
    <section
      className="relative w-full h-[80vh] bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/43/d1/35/43d135d38689527d117c56015d80a458.jpg')",
      }}
    >

      <div className="absolute inset-0 bg-black/50"></div>

  
      <div className="relative z-10 text-white text-center px-4">

        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeIn">
          Upgrade Your Fashion
        </h1>

        <p className="text-lg md:text-xl mb-6 animate-fadeIn delay-200">
          Discover latest trends & collections
        </p>

        <button className="bg-yellow-400 text-black px-6 py-2 rounded-md hover:bg-yellow-500 transition animate-bounce">
          Explore Now
        </button>

      </div>
    </section>
  );
}

export default ShowcaseSection;