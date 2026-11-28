import catalogCards from '../mocks/catalogCards';
import CardTypeEnum from '../shared/enums/cataogCardsEnum';

export const colors = [
  { name: 'Чёрный', value: '#111111' },
  { name: 'Белый', value: '#f4f3ee' },
  { name: 'Фиолетовый', value: '#8229a4' },
  { name: 'Зелёный', value: '#6d9c5c' },
  { name: 'Жёлтый', value: '#d1c12b' },
] as const;

export type ColorName = (typeof colors)[number]['name'];
export type Product = {
  id: number;
  image: string;
  title: string;
  price: number;
  category: CardTypeEnum;
  sizes: readonly string[];
  colors: readonly ColorName[];
  description: string;
};

const categoryDescriptions: Record<CardTypeEnum, string> = {
  [CardTypeEnum.HEADDRESS]: 'Головной убор из коллекции «Соцветие». Лаконичный силуэт и выразительная графика дополняют повседневный образ.',
  [CardTypeEnum.TSHIRT]: 'Футболка из коллекции «Соцветие». Графичный принт становится главным акцентом базового образа.',
  [CardTypeEnum.CLOACK]: 'Плащ из коллекции «Соцветие». Свободный силуэт подходит для многослойных сочетаний.',
  [CardTypeEnum.OVERALL]: 'Комбинезон из коллекции «Соцветие». Цельный силуэт создаёт выразительный образ без сложных сочетаний.',
  [CardTypeEnum.CARDIGAN]: 'Кофта из коллекции «Соцветие». Её можно сочетать с другими вещами коллекции или носить отдельно.',
  [CardTypeEnum.BAG]: 'Сумка из коллекции «Соцветие». Аксессуар завершает образ и поддерживает графичный характер коллекции.',
};

const sizeByCategory: Record<CardTypeEnum, readonly string[]> = {
  [CardTypeEnum.HEADDRESS]: ['Единый размер'],
  [CardTypeEnum.TSHIRT]: ['XS', 'S', 'M', 'L', 'XL'],
  [CardTypeEnum.CLOACK]: ['XS', 'S', 'M', 'L', 'XL'],
  [CardTypeEnum.OVERALL]: ['XS', 'S', 'M', 'L', 'XL'],
  [CardTypeEnum.CARDIGAN]: ['XS', 'S', 'M', 'L', 'XL'],
  [CardTypeEnum.BAG]: ['Единый размер'],
};

export const products: Product[] = catalogCards.map((card) => ({
  ...card,
  price: Number(card.price),
  category: card.type,
  sizes: sizeByCategory[card.type],
  colors: colors.map((color) => color.name),
  description: `${categoryDescriptions[card.type]} На фото показан конкретный вариант изделия. Выбранный цвет и размер указываются в заявке; наличие варианта и детали изделия уточняются при подтверждении заказа.`,
}));

export const getProduct = (id: number) => products.find((product) => product.id === id);
export const formatPrice = (amount: number) => `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`;
