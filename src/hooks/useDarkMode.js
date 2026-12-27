import { useEffect } from "react";
import useLocalStorage from "./useLocalStorage.js";

// Default gelap (identitas navy). Pilihan pengguna disimpan.
export default function useDarkMode() {
  const [dark, setDark] = useLocalStorage("pg-dark", true);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return [dark, () => setDark(!dark)];
}
