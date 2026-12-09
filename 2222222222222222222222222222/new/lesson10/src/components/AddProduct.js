import { useState } from "react";

export default function AddProduct() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [storage, setStorage] = useState("");
  const [color, setColor] = useState("");

  const handleAddProduct = async () => {
    if (!brand || !model || !title || !description || !price || !quantity) {
      alert("Заполните все данные");
      return;
    }

    const data = {
      brand,
      model,
      title,
      description,
      price,
      quantity,
      storage,
      color,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/product/addproduct",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      alert("Товар успешно добавлен");

      if (!response.ok) {
        throw new Error("Ошибка при добавлении товара: " + result.message);
      }
    } catch (err) {}
  };

  return (
    <>
      <h1>Добавление товара</h1>
      <div>
        <input type="text" value={brand}  onChange={(e)=> setBrand(e.target.value)} placeholder="Бренд (например Apple)" />
        <input type="text" value={model}  onChange={(e)=> setModel(e.target.value)} placeholder="Модель" />
        <input type="text" value={title}  onChange={(e)=> setTitle(e.target.value)} placeholder="Заголовок" />
        <input type="text" value={description}  onChange={(e)=> setDescription(e.target.value)} placeholder="Описание" />
        <input type="number" value={price}  onChange={(e)=> setPrice(e.target.value)} placeholder="Цена" />
        <input type="number" value={quantity}  onChange={(e)=> setQuantity(e.target.value)} placeholder="Кол-во" />
        <input type="text" value={storage}  onChange={(e)=>setStorage(e.target.value)} placeholder="Память" />
        <input type="text" value={color}  onChange={(e)=> setColor(e.target.value)} placeholder="Цвет" />
        <button onClick={() => handleAddProduct()}>Добавить</button>
      </div>
    </>
  );
}
