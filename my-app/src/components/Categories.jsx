import { Link } from "react-router-dom";

function Categories() {
  const data = [
    { name: "women", label: "Women", img: "https://i.pinimg.com/736x/6e/d3/5d/6ed35d223caa744d06fd9a3d4b6d56af.jpg" },
    { name: "men", label: "Men", img: "https://i.pinimg.com/1200x/80/28/e4/8028e4627b84d16f84581f0bc379e0ad.jpg" },
    { name: "electronics", label: "Electronics", img: "https://i.pinimg.com/736x/6d/42/35/6d4235228de792d7434361198a4dfec3.jpg" },
    { name: "jewelery", label: "Accessories", img: "https://i.pinimg.com/736x/9f/26/26/9f26261c45b452756b3c9488e88cdd22.jpg" }
  ];

  return (
    <div className="px-10 py-10">
      <h2 className="text-2xl font-bold mb-6">CATEGORIES</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.map((cat, i) => (
          <Link to={`/category/${cat.name}`} key={i}>
            
            <div className="relative h-48 rounded overflow-hidden cursor-pointer hover:scale-105 transition">

              <img
                src={cat.img}
                className="w-full h-full object-cover"
                alt={cat.label}
              />

              <div className="absolute bottom-4 left-4">
                <button className="bg-orange-400 text-white px-3 py-1 rounded">
                  {cat.label}
                </button>
              </div>

            </div>

          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;