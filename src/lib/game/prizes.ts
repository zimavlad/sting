import type { Lang } from '../i18n';

export interface Prize {
	id: string;
	/** Найменший результат у відсотках, за який дається цей мерч. */
	min: number;
	/** Шлях від кореня сайту: файл лежить у static/merch. */
	image: string;
	name: Record<Lang, string>;
}

/**
 * Мерч за результат, від дорогого до дешевого — список від замовника (15.11.2026), пороги
 * змінені на його прохання 26.11.2026: футболка від 95%, брелок від 75%; того ж дня брелок
 * замінено на лимонад (банка 0,33), а футболку — на брелок. Пороги спільні для всіх рівнів.
 * Картинки — заглушки: фото можна покласти в static/merch і змінити тут image. Картинки знятих
 * призів (tshirt.svg) лишаємо: кіоск, що ще на старій версії, бере їх із сервера, поки не
 * перезавантажиться на екрані очікування.
 */
export const PRIZES: readonly Prize[] = [
	{ id: 'keychain', min: 95, image: '/merch/keychain.svg', name: { en: 'Keychain', uk: 'Брелок' } },
	{ id: 'lemonade', min: 75, image: '/merch/lemonade.svg', name: { en: 'Lemonade', uk: 'Лимонад' } },
	{ id: 'stickers', min: 0, image: '/merch/stickers.svg', name: { en: 'Stickers', uk: 'Стікери' } }
];

export const prizeFor = (score: number): Prize => PRIZES.find((p) => score >= p.min) ?? PRIZES[PRIZES.length - 1];
