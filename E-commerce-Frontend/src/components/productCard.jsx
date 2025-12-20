import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from "sweetalert2";
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, categoryId, page, setNextPage, setTotalPages, search }) => {

  const { addToCart } = useCart();
  const [allProduct, setAllProduct] = useState([]);

  const getAllProducts = async () => {
    try {
      let url = `http://localhost:4000/api/products?page=${page}`;
      console.log(categoryId)
      if (categoryId) {
        url = `http://localhost:4000/api/products/${categoryId}?=page=${page}`;
      }

      const response = await axios.get(url);
      const data = response.data.products || [];
      setAllProduct(data);
      setNextPage(response.data.nextPage);
      setTotalPages(response.data.totalPages);

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  useEffect(() => {
    getAllProducts(page);
  }, [categoryId, page]);


  const filteredProducts = allProduct.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase())
  );
  // --------------------------------------
  // 1️⃣ If single product prop mila => usko show karna 
  // --------------------------------------
  const finalProducts = product
    ? [product, ...allProduct]   // dono show honge 
    : allProduct;                // sirf API wale

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

      {filteredProducts.length === 0 ? (
          <p className="text-center text-red-500">No products match your search</p>


      ) : (
        filteredProducts.map((item) => (
          <div
            key={item._id}
            className="w-85 bg-white border border-gray-200 rounded-2xl shadow-sm 
        hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer mx-auto"
          >
            {/* Product Image */}
            <div className="relative w-full h-40 bg-gray-100 overflow-hidden">
              <img
                src={`http://localhost:4000/images/${item.image}`}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Product Info */}
            <div className="p-4 ">
              <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>

              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {item.description}
              </p>

              {/* Stock Status */}
              {item.stock > 4 ? (
                <p className="text-green-600 font-semibold text-sm mt-2">
                  In Stock: {item.stock}
                </p>
              ) : item.stock > 0 ? (
                <p className="text-orange-500 font-semibold text-sm mt-2">
                  Only {item.stock} left!
                </p>
              ) : (
                <p className="text-red-600 font-semibold text-sm mt-2">
                  Unavailable
                </p>
              )}

              {/* Price + Button */}
              <div className="flex justify-between items-center mt-3">
                <p className="text-xl font-bold text-blue-600 " >₹{item.price}</p>

                <div className='mb-3'>
                  <button
                    onClick={() => addToCart(item)}
                    disabled={item.stock === 0}
                    className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 
                ${item.stock === 0
                        ? "text-red-600 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                  >
                    {item.stock === 0 ? "Out Of Stock" : "Add to Cart"}
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))
      )}

    </div>

  );
};

export default ProductCard;
