"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { productCategories, products, type Product } from "@/data/products";
import { site } from "@/data/site";

export function ShopExplorer() {
  const [category, setCategory] = useState<(typeof productCategories)[number]>("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const visible = useMemo(
    () => products.filter((product) => category === "All" || product.category === category),
    [category],
  );

  return (
    <div className="shop-explorer">
      <div className="shop-categories" role="tablist" aria-label="Shop categories">
        {productCategories.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={category === item ? "on" : undefined}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visible.map((product) => (
          <article className="product-card" key={product.id}>
            <button type="button" className="product-main" onClick={() => setSelected(product)}>
              <span className="product-image">
                <Image quality={92} src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, 33vw" />
              </span>
              <small>{product.category}</small>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span className="product-foot"><b>Ask Office</b><i>View Detail</i></span>
            </button>
          </article>
        ))}
      </div>

      {selected ? (
        <section className="product-detail" aria-label={`${selected.name} detail`}>
          <button type="button" className="product-close" onClick={() => setSelected(null)}>Close</button>
          <small>{selected.category}</small>
          <h2>{selected.name}</h2>
          <p>{selected.description}</p>
          <div className="product-detail-rows">
            <div><span>Material</span><p>{selected.material}</p></div>
            <div><span>Made and Design</span><p>{selected.made}</p></div>
            <div><span>Cost</span><p>Ask Office</p></div>
            <div><span>Buy</span><p>Buy at the school office.</p></div>
          </div>
          <a
            className="button button-green"
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Shop order: ${selected.name}`)}&body=${encodeURIComponent(`Hello SNP office, I want to buy: ${selected.name}`)}`}
          >
            Buy
          </a>
        </section>
      ) : null}
    </div>
  );
}
