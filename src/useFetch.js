import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null); // store API data
  const [loading, setLoading] = useState(true); // loading state
  // const [error, setError] = useState(null); // error stateu

  const getJoke = async () => {
    try {
      setLoading(true);
      // setError(null);

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      setData(result); // store in state
      return result;
    } catch (err) {
      console.error("Error fetching joke:", err);
      // setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (url) {
      getJoke();
    }
  }, [url]); // run when url changes

  return { data, loading, getJoke };
};

export default useFetch;
