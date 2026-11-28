import styles from './Contacts.module.css';
import Socials from '../Socials/Socials';

export default function Contacts() {
  return <section className={styles.contacts}>
    <div className={styles.container}>
      <h2 className={styles.title}>Мы всегда на связи</h2>
      <div className={styles.wrapper}>
        <iframe className={styles.map} title="Карта расположения магазина" loading="lazy" src="https://yandex.ru/map-widget/v1/?um=constructor%3Adb908b99538487b1e9b75e521b33447acdd5172ec962cbfb6bc1c2938b0079c6&amp;source=constructor&theme=dark" />
        <div className={styles.box}>
          <a className={styles.link} href="mailto:info@advolatum.ru">info@advolatum.ru</a>
          <p className={styles.link}>Для вопросов по заказу напишите нам на почту.</p>
          <div className={styles.socials}><Socials /></div>
        </div>
      </div>
    </div>
  </section>;
}
