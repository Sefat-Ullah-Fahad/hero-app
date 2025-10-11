
// 📁 src/hooks/usePageLoader.js
import { useState } from "react";

const usePageLoader = (delay = 500) => {
  const [loading, setLoading] = useState(false);

  const showLoader = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), delay);
  };

  return { loading, showLoader, setLoading };
};

export default usePageLoader;
