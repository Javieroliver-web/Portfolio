// Lo que ve quien entra: los dos idiomas completos, los proyectos en su orden
// y el texto animado quieto para quien ha pedido menos movimiento.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { translations } from '../js/modules/translations.js';
import { compareProjects } from '../js/modules/projects.js';
import { resetTypewriter } from '../js/modules/ui.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flat(v, `${p}${k}.`) : [[p + k, v]]));
const es = Object.fromEntries(flat(translations.es));
const en = Object.fromEntries(flat(translations.en));

test('los dos idiomas tienen los mismos textos y ninguno está vacío', () => {
    assert.deepEqual(Object.keys(en).sort(), Object.keys(es).sort());
    for (const [k, v] of [...Object.entries(es), ...Object.entries(en)]) assert.ok(v.trim(), k);
});

test('la tarjeta de cada proyecto dice lo mismo antes y después de cargar los idiomas', () => {
    const cards = Object.keys(es).filter(k => /^projects\..+-project-description$/.test(k));
    assert.ok(cards.length >= 5);
    for (const k of cards) assert.ok(html.includes(es[k]), `index.html no lleva el texto de ${k}`);
});

test('todo texto traducible del HTML existe en español y en inglés', () => {
    for (const [, section, value] of html.matchAll(/data-section="([\w-]+)"\s+data-value="([\w-]+)"/g)) {
        assert.ok(`${section}.${value}` in es, `${section}.${value}`);
        assert.ok(`${section}.${value}` in en, `${section}.${value}`);
    }
});

test('los proyectos se ordenan por su fecha, no por el sitio que ocupan en el HTML', () => {
    const cards = [...html.matchAll(/<article class="card card--project"[^>]*data-date="([\d-]+)" data-title="([^"]+)"/g)]
        .map(([, date, title], i) => ({ dataset: { date, title: title.toLowerCase(), originalIndex: String(i) } }));
    assert.ok(cards.length >= 5);
    const order = type => [...cards].sort(compareProjects(type)).map(c => c.dataset.date);
    assert.deepEqual(order('newest'), [...order('newest')].sort().reverse());
    assert.deepEqual(order('oldest'), [...order('oldest')].sort());
    assert.notDeepEqual(order('newest'), order('oldest'));
    assert.deepEqual([...cards].sort(compareProjects('default')), cards);
});

test('con «reducir movimiento», el texto bajo el nombre no se mueve', (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const el = { textContent: '' };
    globalThis.document = { getElementById: () => el };
    globalThis.window = { matchMedia: () => ({ matches: true }) };
    t.after(() => { delete globalThis.document; delete globalThis.window; });

    resetTypewriter('es');
    const first = el.textContent;
    assert.match(first, /FULL-STACK/);
    t.mock.timers.tick(10_000);
    assert.equal(el.textContent, first);
});
