import "../styles/globals.css";
import { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  // No more providers! Zustand works without them.
  return <Component {...pageProps} />;
}
