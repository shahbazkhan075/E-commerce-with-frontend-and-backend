import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import whiteShoes from "../assets/images/white-shoes.png";
import black from "../assets/images/R.png";
import blue from "../assets/images/r2-removebg-preview.png";
import bgTexture from "../assets/images/run.jpg";
import ProductCard from "../components/productCard.jsx";
import axios from "axios";

const Home = ({ search }) => {
  const [categories, setAllCategory] = useState([]);

  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const [selectCategory, setSelectCategory] = useState({
    name: "",
    catId: "",
  });

  const selectedCategory = (e) => {
    const name = e.target.value;

    // Find selected category
    const matched = categories.find((cat) => cat.name === name);

    // If same checkbox clicked again  unselect
    if (selectCategory.catId === matched?._id) {
      setSelectCategory({ name: "", catId: "" });
      return;
    }

    // Otherwise set new selected category
    setSelectCategory({
      name,
      catId: matched?._id || "",
    });
  };


  // Fetch All Categories
  const getAllCategory = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/category/");
      setAllCategory(res.data.category || []);
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  console.log(categories);

  return (
    <>
      {/* Hero Carousel Section */}
      <div className="relative w-full">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{ backgroundImage: `url(${bgTexture})` }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-gray-200/60"></div>

        <Carousel fade interval={2000} className="relative z-10">
          <Carousel.Item>
            <div className="flex justify-center items-center h-[90vh] bg-transparent">
              <img
                className="h-[70vh] object-contain drop-shadow-2xl"
                src={whiteShoes}
                alt="First slide"
              />
            </div>
            <Carousel.Caption>
              <h3 className="text-3xl font-bold text-black drop-shadow">
                Classic White Sneakers
              </h3>
              <p className="text-gray-800">Step into comfort and elegance.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className="flex justify-center items-center h-[90vh] bg-transparent">
              <img
                className="h-[70vh] object-contain drop-shadow-2xl"
                src={black}
                alt="Second slide"
              />
            </div>
            <Carousel.Caption>
              <h3 className="text-3xl font-bold text-black drop-shadow">
                Minimalist Design
              </h3>
              <p className="text-gray-800">Style meets simplicity.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className="flex justify-center items-center h-[90vh] bg-transparent">
              <img
                className="h-[70vh] object-contain drop-shadow-2xl"
                src={blue}
                alt="Third slide"
              />
            </div>
            <Carousel.Caption>
              <h3 className="text-3xl font-bold text-black drop-shadow">
                Sneaker Adda Collection
              </h3>
              <p className="text-gray-800">
                Designed for movement, made for comfort.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>

      {/* Products Title */}
      <div className="mt-10">
        <h1 className="text-center text-3xl font-bold">OUR PRODUCTS</h1>
      </div>

      {/* Category Filters */}
      <div className="text-center">
          
            <div className="p-4 mt-4">
        <h2 className="text-xl font-semibold text-center text-gray-800 mt-6">
          Filter Products by Category
        </h2>

        <div className="mt-4 flex flex-wrap justify-center gap-9 font-medium">
          <label className="bg-white px-4 py-2 ml-3 border border-gray-300 rounded-lg flex gap-2 items-center cursor-pointer">
            <input
              type="checkbox"
              checked={!selectCategory.catId}   // empty string = false → checkbox checked
              onChange={() => setSelectCategory({ name: "", catId: "" })}
              className="w-4 h-4"
            />
            <span className="pl-2">All Products</span>
          </label>

          {categories.map((c) => (
            <label
              key={c._id}
              className="bg-white px-4 py-2 ml-3 border border-gray-300 rounded-lg flex gap-2 items-center cursor-pointer"
            >
              <input
                type="checkbox"
                value={c.name}
                checked={selectCategory.catId === c._id}  // only 1 selected
                onChange={selectedCategory}
                className="w-4 h-4"
              />
              <span className="pl-2">{c.name}</span>
            </label>
          ))}
        </div>


      </div>

      {/* Product List */}
      <div className="mt-10 container mx-auto px-4">
        <ProductCard categoryId={selectCategory.catId} page={page} setNextPage={setNextPage} setTotalPages={setTotalPages} search={search} />
      </div>

      </div>

      <div className="flex justify-center items-center mt-8 mb-12 gap-4">

        {/* Previous Button */}
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className={`px-5 py-2.5 rounded-xl shadow-md font-medium transition-all border
      ${page === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white text-blue-900 hover:bg-blue-900 "} 
    `}
        >
          ← Previous
        </button>

        {/* Page Indicator */}
        <div className="px-5 py-2.5 bg-white/70 backdrop-blur-md rounded-xl shadow text-blue-900 font-semibold border">
          Page <span className="text-blue-700">{page}</span> / {totalPages}
        </div>

        {/* Next Button */}
        <button
          disabled={!nextPage}
          onClick={() => setPage(nextPage)}
          className={`px-5 py-2.5 rounded-xl shadow-md font-medium transition-all border
      ${!nextPage
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white text-blue-900 hover:bg-blue-900 "}
    `}
        >
          Next →
        </button>

      </div>

    </>
  );
};

export default Home;
