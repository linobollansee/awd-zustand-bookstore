/* components/BookItem.js */
import React from "react";
import { useAppStore } from "../store/useAppStore";
import { Book } from "./BookList";

function BookItem({ book }: { book: Book }) {
  // Subscribe only to addToCart action
  const addToCart = useAppStore((state) => state.addToCart);

  const handleAddClick = () => {
    addToCart(book);
  };

  console.log(`BookItem rendered: ${book.title}`);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{book.title}</h3>
      <p>Price: ${book.price}</p>
      <button onClick={handleAddClick}>Add to Cart</button>
    </div>
  );
}

export default BookItem;
