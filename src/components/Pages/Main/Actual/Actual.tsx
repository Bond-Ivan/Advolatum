import { ReactElement, useState } from "react";
import styles from "./Actual.module.css";
import ProductCard from "../../../ProductCard/ProductCard";
import { products } from "../../../../shop/products";

function Actual(): ReactElement {
    const [cardsCount, setCardsCount] = useState<number>(4);

    const loadMoreCards = () => {
        setCardsCount(prevCards => prevCards + 4);
    };

    return (
        <section className={styles.actual}>
            <div className={styles.container}>
                <h2 className={styles.title}>Актуальное</h2>
                <ul className={styles.list}>
                    {products.slice(0, cardsCount).map((product) => {
                        return (
                            <ProductCard key={product.id} product={product} type="actualCard" />
                        )
                    })}
                </ul>
                {cardsCount < 8 && (
                    <button className={styles.button} onClick={loadMoreCards}>Смотреть больше</button>
                )}
            </div>
        </section>
    )
}

export default Actual;
