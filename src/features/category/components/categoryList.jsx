import  {useGetAll} from "../hooks/useGetAll";
import React, { useEffect } from "react";
export default function CategoryList() {
  const { categories, loading, error } = useGetAll();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Failed to load categories</p>;

  return (
  <ul className="flex justify-around gap-2 text-center">
    {categories.map((item) => (
      <li
        key={item._id}
        className="w-[15%] py-10 bg-white rounded-lg shadow hover:shadow-md hover:bg-gray-50 cursor-pointer transition-all duration-200"
      >
        <span className="text-sm font-medium text-gray-700">{item.name}</span>
      </li>
    ))}
  </ul>
);

}
