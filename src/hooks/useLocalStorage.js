import { useEffect, useState } from "react";

export default function useLocalStorage(key, defaultValue) {
  const getInitialValue = () => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue !== null ? JSON.parse(storedValue) : defaultValue;
    } catch (e) {
      console.warn(`Error reading localStorage key “${key}”:`, e);
      return defaultValue;
    }
  };

  const [value, setValue] = useState(getInitialValue);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error setting localStorage key “${key}”:`, e);
    }
  }, [key, value]);

  return [value, setValue];
}
