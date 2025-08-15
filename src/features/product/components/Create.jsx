import { useState } from "react";
import { useCreate } from "../../product/hooks/useCreate";
import { useGetAll as useGetAllCategories } from "../../category/hooks/useGetAll";
export default function Create() {
  const { create, loading, error, product } = useCreate();
  const { categories } = useGetAllCategories();
  console.log("categories", categories);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const product = { form };
      console.log("form", product);
      await create(form);
      // alert("Product created successfully!");
    } catch {
      // alert("Failed to create product");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        type="text"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        style={{ border: "1px solid black" }}
      />
      <input
        name="description"
        type="text"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <input
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />
      <input
        name="stock_quantity"
        type="number"
        value={form.stock}
        onChange={handleChange}
        placeholder="stock_quantity"
      />

      <select
        name="category_id"
        value={form.category_id}
        onChange={handleChange}
      >
        <option value="">- Chọn nhóm -</option>
        {categories &&
          categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
      {product && <p style={{ color: "green" }}>Created: {product.name}</p>}
    </form>
  );
}
