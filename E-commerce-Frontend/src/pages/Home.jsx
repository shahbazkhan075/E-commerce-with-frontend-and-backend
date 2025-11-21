import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import whiteShoes from "../assets/images/white-shoes.png";
import black from "../assets/images/R.png";
import blue from "../assets/images/r2-removebg-preview.png";
import bgTexture from "../assets/images/run.jpg"; 
import ProductCard from '../components/productCard.jsx'
const Home = () => {
  
  return (
    <>
      <div className="relative w-full">
        <div
          className="absolute inset-0 bg-cover  bg-center opacity-90"
          style={{
            backgroundImage: `url(${bgTexture})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-gray-200/60"></div>
        <Carousel fade interval={3000} className="relative z-10">
          <Carousel.Item>
            <div className="flex justify-center items-center h-[80vh] bg-transparent">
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
              <p className="text-gray-800">
                Step into comfort and elegance every day.
              </p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className="flex justify-center items-center h-[80vh] bg-transparent">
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
              <p className="text-gray-800">
                Perfect for every outfit — style meets simplicity.
              </p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className="flex justify-center items-center h-[80vh] bg-transparent">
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

        <div className='mt-10'><h1 className='text-center'>OUR PRODUCTS</h1></div>
      <div className="mt-20  container  ">
             <ProductCard/>
      </div>
    </>
  );
};

export default Home;
