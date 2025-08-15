import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGet } from "../features/product/hooks/useGet";
export default function ProductDetail() {
  const { productId } = useParams();
  const { product } = useGet(productId);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl object-cover w-full h-auto max-h-[400px]"
          />
        </div>

        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
            <p className="text-xl text-red-500 font-semibold mb-4">
              {product.price}₫
            </p>
            <p className="text-gray-600 mb-6">{product.description}</p>
          </div>

          <div className="flex gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg">
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
