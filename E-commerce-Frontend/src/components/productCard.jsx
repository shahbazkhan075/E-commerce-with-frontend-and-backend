import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from "sweetalert2";
import { useCart } from '../context/CartContext';

const ProductCard = ({product}) => {

    const {addToCart}=useCart()
    const [allProduct, setAllProduct] = useState([]);

    const getAllProducts = async () => {
        try {
            const response = await axios.get('http://localhost:4000/api/products');
            const data = response.data.products ? response.data.products : [];
            setAllProduct(data);
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error!",
                text: error.response?.data?.message || "Something went wrong",
            });
        }
    };

    useEffect(() => {
        getAllProducts();
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {allProduct.map((item) => (
                <div
                    key={item._id}
                    className="w-70 bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                    {/* Product Image */}
                    <div className="relative w-full h-40 bg-gray-100">
                        <img
                            src={`http://localhost:4000/images/${item.image}`}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-500 mb-1">{item.description}</p>
                        <p className="text-yellow-400 mb-1 text-sm">⭐⭐⭐⭐⭐</p>

                        <div className="flex justify-between items-center">
                            <p className="text-xl font-bold text-blue-600">₹{item.price}</p>

                            <button 
                            onClick={()=>addToCart(item)}
                            className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-all">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            ))}

        </div>
    );
};

export default ProductCard;
