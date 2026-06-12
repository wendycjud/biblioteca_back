import { Libro } from '../types/Libro';
import { CrearLibroDTO } from '../types/CrearLibroDTO';
const libros: Libro[] = [
    {
        id: 1,
        titulo: 'Clean Code',
        autor: 'Robert Martin',
        stock: 5,
        anio: 2008,
        estado: 'ACTIVO'
    }
];
export const obtenerLibros = () => {
    return libros;
};

export const buscarLibroPorId = (
    id: number
): Libro | undefined => {

    return libros.find(
        libro => libro.id === id
    );

};
export const registrarLibro = (
    datos: CrearLibroDTO
): Libro => {

    const nuevoLibro: Libro = {
        id: libros.length + 1,
        ...datos
    };

    libros.push(nuevoLibro);

    return nuevoLibro;
};