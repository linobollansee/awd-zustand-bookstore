# 📚 Bookstore - Zustand State Management Demo

A modern Next.js bookstore application demonstrating efficient state management with **Zustand**. This project showcases how to migrate from React Context API to Zustand for better performance and cleaner code architecture.

## ✨ Features

- 🔍 **Search & Filter** - Search through available books with real-time filtering
- 🛒 **Shopping Cart** - Add and remove books from your cart
- ⚡ **Optimized Performance** - Fine-grained subscriptions prevent unnecessary re-renders
- 🎯 **Clean Architecture** - No provider hell, simple and scalable state management
- 📱 **Responsive Design** - Works seamlessly across devices
- 🔧 **TypeScript** - Full type safety throughout the application

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Runtime**: React 19

## 📁 Project Structure

```
awd-zustand-bookstore/
├── components/          # React components
│   ├── BookItem.tsx    # Individual book display with "Add to Cart"
│   ├── BookList.tsx    # Displays filtered list of books
│   ├── Cart.tsx        # Shopping cart component
│   └── FilterBar.tsx   # Search input component
├── pages/              # Next.js pages
│   ├── _app.tsx        # App wrapper (no providers needed!)
│   └── index.tsx       # Home page
├── store/              # Zustand store
│   └── useAppStore.ts  # Centralized state management
├── context/            # Legacy Context API (for reference)
│   ├── CartContext.tsx
│   └── FilterContext.tsx
└── styles/             # CSS styles
```

## 🎯 Why Zustand?

This project demonstrates the advantages of Zustand over React Context:

### Before (React Context):

- ❌ Multiple nested providers creating "Provider Hell"
- ❌ Unnecessary re-renders on every state change
- ❌ All consumers re-render when any context value changes
- ❌ Boilerplate code for each context

### After (Zustand):

- ✅ No providers needed - direct store access
- ✅ Components subscribe only to the state they use
- ✅ Minimal re-renders - only when relevant state changes
- ✅ Simple, intuitive API with less code

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/linobollansee/awd-zustand-bookstore.git
cd awd-zustand-bookstore
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 💡 How It Works

### State Management with Zustand

The entire application state is managed in a single store (`store/useAppStore.ts`):

```typescript
export const useAppStore = create<AppStore>((set) => ({
  // Search state
  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),

  // Cart state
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

### Fine-Grained Subscriptions

Components subscribe only to the state they need:

```typescript
// Subscribe to action only - no re-renders when cart changes
const addToCart = useAppStore((state) => state.addToCart);

// Subscribe to specific state - only re-renders when cartItems changes
const cartItems = useAppStore((state) => state.cartItems);
```

## 📖 Learning Resources

- **[CHALLENGE.md](./CHALLENGE.md)** - Original challenge description and requirements
- **[WALKTHROUGH.md](./WALKTHROUGH.md)** - Step-by-step migration guide from Context to Zustand

## 🎓 Key Concepts Demonstrated

1. **State Management**: Centralized store with Zustand
2. **Performance Optimization**: Selective re-rendering with fine-grained subscriptions
3. **TypeScript Integration**: Full type safety in state management
4. **Component Composition**: Clean separation of concerns
5. **Uncontrolled Inputs**: Reducing re-renders in form inputs

## 🧪 Testing the Improvements

Open your browser's console and observe the render logs:

### Search Functionality:

- Type in the search bar → FilterBar doesn't re-render (uncontrolled input)
- Search results update → Only BookList re-renders

### Cart Functionality:

- Add item to cart → Only Cart component re-renders
- Remove item → Only Cart component re-renders
- BookItem components don't re-render when cart changes

## 🔍 Component Breakdown

### FilterBar Component

```typescript
// Only subscribes to setSearchTerm - never re-renders after mount
const setSearchTerm = useAppStore((state) => state.setSearchTerm);
```

### BookList Component

```typescript
// Only subscribes to searchTerm - re-renders when search changes
const searchTerm = useAppStore((state) => state.searchTerm);
```

### BookItem Component

```typescript
// Only subscribes to addToCart action - no re-renders on cart changes
const addToCart = useAppStore((state) => state.addToCart);
```

### Cart Component

```typescript
// Subscribes to cart data and actions - only re-renders when cart changes
const cartItems = useAppStore((state) => state.cartItems);
const removeFromCart = useAppStore((state) => state.removeFromCart);
```

## 🤝 Contributing

This is an educational project. Feel free to fork and experiment with:

- Adding new features (user authentication, wishlist, etc.)
- Implementing persistence with Zustand middleware
- Adding more complex filtering options
- Improving the UI/UX

## 📚 Additional Resources

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Built as part of the Advanced Web Development curriculum
- Demonstrates modern React patterns and best practices
- Special thanks to the Zustand team for creating an excellent state management solution

---

**Happy Coding!** 🚀 If you have questions, check out [WALKTHROUGH.md](./WALKTHROUGH.md) for detailed implementation guidance.
