
"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/redux/store/store";

export default function AuthProviderStoreProvider({ children }) {
  const [store, setStore] = useState(null);

  useEffect(() => {
    const reduxStore = makeStore();
    setStore(reduxStore);
  }, []);

  if (!store) {
    return null;
  }

  return <Provider store={store}>{children}</Provider>;
}
