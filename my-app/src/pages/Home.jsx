import Hero from "../components/Hero";
import ShowcaseSection from "../components/ShowcaseSection"; 
import Categories from "../components/Categories";
import Products from "./Products";

function Home() {
  return (
    <>
      <Hero />
      <ShowcaseSection />
      <Categories /> 
      <Products />
    </>
  );
}

export default Home;