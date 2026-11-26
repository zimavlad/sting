import { describe, expect, it } from 'vitest';
import { PRIZES, prizeFor } from './prizes';
import { TIERS } from './config';

describe('prizeFor', () => {
	it('межі порогів: брелок від 95%, лимонад від 75%, решта — стікери', () => {
		expect(prizeFor(100).id).toBe('keychain');
		expect(prizeFor(95).id).toBe('keychain');
		expect(prizeFor(94.9).id).toBe('lemonade');
		expect(prizeFor(75).id).toBe('lemonade');
		expect(prizeFor(74.9).id).toBe('stickers');
		expect(prizeFor(50).id).toBe('stickers');
	});

	it('0% теж отримує мерч: зарано, запізно й промах ідуть зі стікерами', () => {
		expect(prizeFor(0).id).toBe('stickers');
	});

	it('призів рівно три, як погодив замовник', () => {
		expect(PRIZES.map((p) => p.id)).toEqual(['keychain', 'lemonade', 'stickers']);
	});

	it('головний приз і вердикт «Перехоплено» мають один поріг: гравець бачить, що виграв', () => {
		expect(PRIZES[0].min).toBe(TIERS.intercepted);
	});

	it('список іде від дорогого до дешевого, інакше пошук дасть не той приз', () => {
		const mins = PRIZES.map((p) => p.min);
		expect(mins).toEqual([...mins].sort((a, b) => b - a));
		expect(mins.at(-1)).toBe(0);
	});

	it('у кожного призу є назва обома мовами й картинка', () => {
		for (const p of PRIZES) {
			expect(p.name.en).toBeTruthy();
			expect(p.name.uk).toBeTruthy();
			expect(p.image).toMatch(/^\/merch\//);
		}
	});
});
