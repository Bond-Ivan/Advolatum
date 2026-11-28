import styles from './Documentation.module.css';

export default function Documentation() {
  return <main><section className={styles.documentation}><div className={styles.container}>
    <h1>Обработка данных заказа</h1>
    <p className={styles.description}>Это демонстрационный интернет-магазин. При отправке заявки введённые вами имя, контактные данные, адрес и состав корзины передаются сервису Formspree для доставки письма владельцу проекта. Данные используются для связи по заявке. Не указывайте платёжные реквизиты: сайт не принимает оплату.</p>
    <p className={styles.description}>Отправка заявки не подтверждает наличие товара. Цвет, доставка и способ оплаты уточняются при обратной связи. Если вы хотите удалить отправленную заявку, напишите на <a href="mailto:info@advolatum.ru">info@advolatum.ru</a>.</p>
  </div></section></main>;
}
