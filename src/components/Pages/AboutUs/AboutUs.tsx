import { ReactElement } from "react";
import Contacts from "../../Contacts/Contacts";
import styles from "./AboutUs.module.css";
import firstImage from "../../../assets/aboutUs-image1.jpg";
import secondImage from "../../../assets/aboutUs-image2.jpg";
import thirdImage from "../../../assets/aboutUs-image3.jpg";

function AboutUs(): ReactElement {
    return (
        <main>
            <section>
                <div className={styles.container}>
                    <h2 className={styles.title}>О нас</h2>
                    <p className={styles.description}>
                        Advolatum — концептуальный магазин одежды и аксессуаров с коллекцией «Соцветие».
                        В каталоге представлены головные уборы, футболки, плащи, комбинезон, кофты и сумка.
                        На странице каждого изделия можно выбрать размер и указать желаемый цвет, а затем
                        отправить заявку. Мы подтвердим доступность выбранного варианта, детали доставки
                        и способ оплаты перед оформлением заказа.
                    </p>
                    <div className={styles.box}>
                        <img src={firstImage} className={styles.firstImage} alt="Товар магазина" />
                        <img src={secondImage} className={styles.secondImage} alt="Товар магазина" />
                        <img src={thirdImage} className={styles.thirdImage} alt="Товар магазина" />
                    </div>
                </div>
            </section>
            <Contacts />
        </main>
    )
};

export default AboutUs;
