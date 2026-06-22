import style from "./Product.module.scss";
import React, { useState } from "react";
export default function Product() {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeProduct, setActiveProduct] = useState(null);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((response) => response.json())
      .then((data) => {
        setTimeout(() => {
          setProducts(data);
          setLoading(false);
        }, 1000);
      })
      .catch((error) => {
        console.error("Error call API:", error);
        setLoading(false);
      });
  }, []);

  const capitalizeFirstLetter = (string) => {
    if (!string) return "";
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const truncateBody = (text) => {
    if (text.length <= 100) return text;
    return text.substring(0, 100) + "...";
  };

  return (
    <div className={style["product-container"]}>
      <h1>Product List</h1>
      {loading ? (
        <div className={style["loading"]}>Loading...</div>
      ) : (
        <div className={style["product-grid"]}>
          {products.map((product) => (
            <div className={style["product-card"]} key={product.id}>
              <div className={style["product-info"]}>
                <h3>{capitalizeFirstLetter(product.title)}</h3>
                <p>{truncateBody(product.body)}</p>
              </div>
              <button
                className={style["detail-btn"]}
                onClick={() => setActiveProduct(product)}
              >
                View detail
              </button>
            </div>
          ))}
        </div>
      )}
      {activeProduct && (
        <div
          className={style["modal-overlay"]}
          onClick={() => setActiveProduct(null)}
        >
          <div className={style["modal-content"]}>
            <button
              className={style["close-btn"]}
              onClick={() => setActiveProduct(null)}
            >
              &times;
            </button>
            <h2>{capitalizeFirstLetter(activeProduct.title)}</h2>
            <p>{activeProduct.body}</p>
          </div>
        </div>
      )}
    </div>
  );
}
