import { ITEMS } from '../../../constants/ItemData';
import { filterItems } from '../tasks';

describe("Test del fichero task, funcion filteredItems modelo CAJA BLANCA", () => {

    test("Cadena vacía: '' devuelve todos los elementos (25)", () => {
        expect(filterItems('', ITEMS)).toHaveLength(ITEMS.length);
    });

    test("Poner coincidencias parciales: 'Examen' devuelve 4 resultados", () => {
        expect(filterItems('Examen', ITEMS)).toHaveLength(4);
    });

    test("Palabra que no coincide: 'hola' devuelve 0 resultados", () => {
        expect(filterItems('xyznoexiste', ITEMS)).toStrictEqual([]);
    });

});

describe("Test del fichero task, funcion filteredItems modelo CAJA NEGRA", () => {

    test("Comprobacion de toLowerCase(): 'eXaMen' devuelve 4 resultados ", () => {
        expect(filterItems('eXaMen', ITEMS)).toHaveLength(4);
    });

    test("includes() detecta subcadenas: 'Final' devuelve 2 resultados sin ser palabra principal", () => {
        expect(filterItems('Final', ITEMS)).toHaveLength(2);
    });

    test("Filtrar sobre ITEMS original, no sobre resultados previos: 'examen'-->4, 'final'-->2", () => {
        expect(filterItems('examen', ITEMS)).toHaveLength(4);
        expect(filterItems('final', ITEMS)).toHaveLength(2);
    });
});
