"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { productCategories, products, type Product } from "@/data/products";
import { site } from "@/data/site";

export function ShopExplorer() {
  const [category, setCategory] = useState<(typeof productCategories)[number]>("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = useMemo(
    () =>
      products.filter((product) => {
        if (category === "All") return true;
        if (category === "Uniform") return ["Uniform", "Boys", "Girls"].includes(product.category);
        return product.category === category;
      }),
    [category],
  );

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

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
                <Image
                  quality={92}
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 700px) 50vw, 33vw"
                />
              </span>
              <small>{product.category}</small>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span className="product-foot">
                <b>Ask Office</b>
                <i>View Detail</i>
              </span>
            </button>
          </article>
        ))}
      </div>

      {selected ? (
        <div
          className="product-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="product-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} detail`}
          >
            <button
              ref={closeRef}
              type="button"
              className="product-dialog-close"
              aria-label="Close detail"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <div className="product-dialog-image">
              <Image
                quality={95}
                src={selected.image}
                alt={selected.name}
                fill
                sizes="(max-width: 700px) 90vw, 520px"
              />
            </div>
            <div className="product-dialog-copy">
              <small>{selected.category}</small>
              <h2>{selected.name}</h2>
              <p className="product-dialog-description">{selected.description}</p>
              <div className="product-dialog-rows">
                <div>
                  <span>Description</span>
                  <p>{selected.description}</p>
                </div>
                <div>
                  <span>Material</span>
                  <p>{selected.material}</p>
                </div>
                <div>
                  <span>Made and Design</span>
                  <p>{selected.made}</p>
                </div>
                <div>
                  <span>Cost</span>
                  <p>Ask Office</p>
                </div>
              </div>
              <a
                className="button button-green product-dialog-buy"
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Shop order: ${selected.name}`)}&body=${encodeURIComponent(`Hello SNP office, I want to buy: ${selected.name}`)}`}
              >
                Buy at School Office
              </a>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
