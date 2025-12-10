# Walkthrough: Migrating from useContext to Zustand

This walkthrough will guide you through refactoring the Bookstore app from React Context to Zustand for better performance and maintainability.

## Table of Contents

1. [Understanding the Current Problem](#understanding-the-current-problem)
2. [Installing Zustand](#installing-zustand)
3. [Creating the Zustand Store](#creating-the-zustand-store)
4. [Refactoring Components](#refactoring-components)
5. [Removing Context Providers](#removing-context-providers)
6. [Bonus: Optimizing FilterBar](#bonus-optimizing-filterbar)
7. [Testing & Verification](#testing--verification)

---

## Understanding the Current Problem

### Current Architecture Issues:

**Provider Hell in `_app.tsx`:**

```tsx
<FilterProvider>
  <CartProvider>
    <Component {...pageProps} />
  </CartProvider>
</FilterProvider>
```

**Unnecessary Re-renders:**

- Every keystroke in `FilterBar` triggers re-renders in all components using `FilterContext`
- Adding items to cart re-renders all `CartContext` consumers
- Components can't subscribe to specific slices of state

**What We'll Fix:**

- ✅ Eliminate nested providers
- ✅ Reduce unnecessary re-renders
- ✅ Allow components to subscribe only to the state they need
- ✅ Create a scalable state management solution

---

## Step 1: Installing Zustand

First, install Zustand in your project:

```bash
npm install zustand
```

or

```bash
yarn add zustand
```

---

## Step 2: Creating the Zustand Store

Create a new file `store/useAppStore.ts` (or `store/useAppStore.js` if not using TypeScript):

```tsx
// store/useAppStore.ts
import { create } from "zustand";

// Define the Book type (or import from your types)
export type Book = {
  id: number;
  title: string;
  price: number;
};

// Define the store's state and actions
type AppStore = {
  // Filter state
  searchTerm: string;
  setSearchTerm: (term: string) => void;

  // Cart state
  cartItems: Book[];
  addToCart: (book: Book) => void;
  removeFromCart: (index: number) => void;
};

// Create the Zustand store
export const useAppStore = create<AppStore>((set) => ({
  // Filter state & actions
  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),

  // Cart state & actions
  cartItems: [],
  addToCart: (book) =>
    set((state) => ({
      cartItems: [...state.cartItems, book],
    })),
  removeFromCart: (index) =>
    set((state) => ({
      cartItems: state.cartItems.filter((_, i) => i !== index),
    })),
}));
```

**What's happening here?**

- `create()` from Zustand creates our global store
- `set()` is used to update state (similar to `setState`)
- State and actions are defined in one place
- No providers needed!

---

## Step 3: Refactoring Components

### 3.1 Update `FilterBar.tsx`

**Before (with Context):**

```tsx
import React, { ChangeEvent } from "react";
import { useFilter } from "../context/FilterContext";

function FilterBar() {
  const { searchTerm, setSearchTerm } = useFilter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  console.log("FilterBar rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Search books..."
        value={searchTerm}
        onChange={handleChange}
      />
    </div>
  );
}

export default FilterBar;
```

**After (with Zustand):**

```tsx
import React, { ChangeEvent } from "react";
import { useAppStore } from "../store/useAppStore";

function FilterBar() {
  // Subscribe only to setSearchTerm (not searchTerm)
  const setSearchTerm = useAppStore((state) => state.setSearchTerm);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  console.log("FilterBar rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Search books..."
        onChange={handleChange}
      />
    </div>
  );
}

export default FilterBar;
```

**Key Changes:**

- Import `useAppStore` instead of `useFilter`
- Use selector function: `useAppStore((state) => state.setSearchTerm)`
- Remove `value={searchTerm}` to make it uncontrolled (reduces re-renders)
- Component only subscribes to `setSearchTerm`, so it won't re-render when `searchTerm` changes

### 3.2 Update `BookList.tsx`

**Before (with Context):**

```tsx
import React, { useEffect, useState } from "react";
import { useFilter } from "../context/FilterContext";
import BookItem from "./BookItem";

export type Book = {
  id: number;
  title: string;
  price: number;
};

const allBooks: Book[] = [
  { id: 1, title: "The Great Gatsby", price: 10.99 },
  { id: 2, title: "1984", price: 8.99 },
  { id: 3, title: "To Kill a Mockingbird", price: 12.5 },
];

function BookList() {
  const { searchTerm } = useFilter();
  const [filteredBooks, setFilteredBooks] = useState(allBooks);

  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const newBooks = allBooks.filter((b) =>
      b.title.toLowerCase().includes(lowerSearch)
    );
    setFilteredBooks(newBooks);
  }, [searchTerm]);

  console.log("BookList rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Available Books</h2>
      {filteredBooks.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
```

**After (with Zustand):**

```tsx
import React, { useEffect, useState } from "react";
import { useAppStore } from "../store/useAppStore";
import BookItem from "./BookItem";

export type Book = {
  id: number;
  title: string;
  price: number;
};

const allBooks: Book[] = [
  { id: 1, title: "The Great Gatsby", price: 10.99 },
  { id: 2, title: "1984", price: 8.99 },
  { id: 3, title: "To Kill a Mockingbird", price: 12.5 },
];

function BookList() {
  // Subscribe only to searchTerm
  const searchTerm = useAppStore((state) => state.searchTerm);
  const [filteredBooks, setFilteredBooks] = useState(allBooks);

  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const newBooks = allBooks.filter((b) =>
      b.title.toLowerCase().includes(lowerSearch)
    );
    setFilteredBooks(newBooks);
  }, [searchTerm]);

  console.log("BookList rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Available Books</h2>
      {filteredBooks.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
```

**Key Changes:**

- Import `useAppStore` instead of `useFilter`
- Use selector: `useAppStore((state) => state.searchTerm)`
- Component only subscribes to `searchTerm`, not `setSearchTerm`

### 3.3 Update `BookItem.tsx`

**Before (with Context):**

```tsx
import React from "react";
import { useCart } from "../context/CartContext";
import { Book } from "./BookList";

function BookItem({ book }: { book: Book }) {
  const { addToCart } = useCart();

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
```

**After (with Zustand):**

```tsx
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
```

**Key Changes:**

- Import `useAppStore` instead of `useCart`
- Use selector: `useAppStore((state) => state.addToCart)`
- Component only subscribes to the action, not cart state

### 3.4 Update `Cart.tsx`

**Before (with Context):**

```tsx
import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart } = useCart();

  console.log("Cart rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item, idx) => (
            <li key={idx} style={{ marginBottom: "5px" }}>
              {item.title} - ${item.price}
              <button
                onClick={() => removeFromCart(idx)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
```

**After (with Zustand):**

```tsx
import React from "react";
import { useAppStore } from "../store/useAppStore";

function Cart() {
  // Subscribe to both cartItems and removeFromCart
  const cartItems = useAppStore((state) => state.cartItems);
  const removeFromCart = useAppStore((state) => state.removeFromCart);

  console.log("Cart rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item, idx) => (
            <li key={idx} style={{ marginBottom: "5px" }}>
              {item.title} - ${item.price}
              <button
                onClick={() => removeFromCart(idx)}
                style={{ marginLeft: "10px" }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
```

**Key Changes:**

- Import `useAppStore` instead of `useCart`
- Use selectors for both `cartItems` and `removeFromCart`
- This component will only re-render when cart items change

---

## Step 4: Removing Context Providers

Update `_app.tsx` to remove the Context providers:

**Before:**

```tsx
import "../styles/globals.css";
import { FilterProvider } from "../context/FilterContext";
import { CartProvider } from "../context/CartContext";
import { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <FilterProvider>
      <CartProvider>
        <Component {...pageProps} />
      </CartProvider>
    </FilterProvider>
  );
}
```

**After:**

```tsx
import "../styles/globals.css";
import { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  // No more providers! Zustand works without them.
  return <Component {...pageProps} />;
}
```

**What changed?**

- Removed `FilterProvider` and `CartProvider` imports
- Removed nested provider components
- Much cleaner code!

---

## Step 5: Bonus - Optimizing FilterBar with useRef

For even better performance, we can make the search input uncontrolled and only update the store when the user clicks a "Search" button:

```tsx
import React, { useRef } from "react";
import { useAppStore } from "../store/useAppStore";

function FilterBar() {
  const inputRef = useRef<HTMLInputElement>(null);
  const setSearchTerm = useAppStore((state) => state.setSearchTerm);

  const handleSearch = () => {
    if (inputRef.current) {
      setSearchTerm(inputRef.current.value);
    }
  };

  console.log("FilterBar rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <input ref={inputRef} type="text" placeholder="Search books..." />
      <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
        Search
      </button>
    </div>
  );
}

export default FilterBar;
```

**Benefits:**

- `FilterBar` only re-renders once (on mount)
- Typing in the input doesn't trigger any re-renders
- Search happens only when the button is clicked

---

## Step 6: Testing & Verification

### What to Test:

1. **Search Functionality:**

   - Type in the search bar
   - Click "Search" (if you added the button)
   - Verify books filter correctly

2. **Cart Functionality:**

   - Add books to cart
   - Remove books from cart
   - Verify cart updates correctly

3. **Performance Improvements:**

Open your browser's console and check the log messages:

**Before (with Context):**

- Typing in search bar → `FilterBar rendered` on every keystroke
- Adding to cart → All `BookItem` components re-render

**After (with Zustand):**

- Typing in search bar → No re-renders (if using uncontrolled input)
- Clicking Search → Only `BookList` re-renders
- Adding to cart → Only `Cart` re-renders

### Console Output Comparison:

**Old Behavior (Context):**

```
User types "gatsby":
FilterBar rendered
FilterBar rendered  // "g"
FilterBar rendered  // "ga"
FilterBar rendered  // "gat"
FilterBar rendered  // "gats"
FilterBar rendered  // "gatsb"
FilterBar rendered  // "gatsby"
BookList rendered (6 times!)
```

**New Behavior (Zustand):**

```
User types "gatsby":
(No console logs - no re-renders!)

User clicks "Search":
BookList rendered (1 time only!)
```

---

## Understanding Selectors

Zustand's selector pattern is key to preventing unnecessary re-renders:

```tsx
// ❌ BAD: Component subscribes to entire store
const state = useAppStore();
const searchTerm = state.searchTerm;

// ✅ GOOD: Component subscribes only to searchTerm
const searchTerm = useAppStore((state) => state.searchTerm);
```

**How it works:**

- Zustand tracks which parts of state each component uses
- Component only re-renders when its selected state changes
- Other state changes don't trigger re-renders

---

## Benefits Summary

### Before (Context):

- ❌ Nested providers in `_app.tsx`
- ❌ Every keystroke triggers re-renders
- ❌ All consumers re-render on any state change
- ❌ Difficult to scale with more state

### After (Zustand):

- ✅ No providers needed
- ✅ Components only re-render when their selected state changes
- ✅ Uncontrolled input prevents unnecessary re-renders
- ✅ Easy to add more state slices
- ✅ Cleaner, more maintainable code

---

## Scaling Your Store

Need to add more features? Easy! Just add them to your store:

```tsx
export const useAppStore = create<AppStore>((set) => ({
  // Existing state...
  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),
  cartItems: [],
  addToCart: (book) =>
    set((state) => ({ cartItems: [...state.cartItems, book] })),
  removeFromCart: (index) =>
    set((state) => ({
      cartItems: state.cartItems.filter((_, i) => i !== index),
    })),

  // New feature: User authentication
  user: null,
  login: (userData) => set({ user: userData }),
  logout: () => set({ user: null }),

  // New feature: Theme
  theme: "light",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
}));
```

No new providers needed!

---

## Common Patterns

### Pattern 1: Selecting Multiple Values

```tsx
// If you need multiple values, you can select them together
const { cartItems, removeFromCart } = useAppStore((state) => ({
  cartItems: state.cartItems,
  removeFromCart: state.removeFromCart,
}));
```

### Pattern 2: Derived State

```tsx
// Calculate derived values inside selectors
const cartTotal = useAppStore((state) =>
  state.cartItems.reduce((sum, item) => sum + item.price, 0)
);
```

### Pattern 3: Actions Only

```tsx
// For action-only components (no state subscription)
const addToCart = useAppStore((state) => state.addToCart);
```

---

## Troubleshooting

### Issue: Component not updating

**Problem:** Component doesn't re-render when state changes
**Solution:** Make sure you're using a selector function:

```tsx
// ✅ Correct
const searchTerm = useAppStore((state) => state.searchTerm);

// ❌ Wrong (won't subscribe to changes)
const searchTerm = useAppStore.getState().searchTerm;
```

### Issue: Too many re-renders

**Problem:** Component re-renders too often
**Solution:** Narrow your selector to only what you need:

```tsx
// ❌ Subscribes to entire store
const store = useAppStore();

// ✅ Only subscribes to searchTerm
const searchTerm = useAppStore((state) => state.searchTerm);
```

---

## Conclusion

You've successfully migrated from React Context to Zustand! Your bookstore app now has:

- ✅ Better performance with fewer re-renders
- ✅ Cleaner code without provider hell
- ✅ Scalable state management
- ✅ Fine-grained subscriptions

The app works exactly the same from a user perspective, but is now more efficient and maintainable under the hood.

**Next Steps:**

- Experiment with adding new features (user auth, themes, etc.)
- Try implementing persistence with Zustand middleware
- Explore DevTools integration for debugging

Happy coding! 🚀
