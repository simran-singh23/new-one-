function Hero() {
  return (
    <div className="h-[500px] bg-gray-200 flex items-center px-16">
      
      <div className="w-1/2">
        <h1 className="text-5xl font-bold">
        Shop the Latest Trends <br/> IS HERE
        </h1>

        <p className="mt-4 text-gray-600">
       Discover millions of products at unbeatable prices
        </p>

        <button className="mt-6 border px-6 py-2">
          SHOP NOW →
        </button>
      </div>

      <div className="w-1/2">
        <img 
          src="https://i.pinimg.com/736x/5a/48/d0/5a48d0af1eb11fe0652238baad2eb9bf.jpg"
          className="max-h-[400px] w-full object-contain"
        />
      </div>

    </div>
  );
}

export default Hero; 