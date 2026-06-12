import { Request, Response } from 'express';
import { obtenerLibros } from '../services/libros.service';
import { buscarLibroPorId } from '../services/libros.service';
import { registrarLibro } from '../services/libros.service';
import { CrearLibroDTO } from '../types/CrearLibroDTO';
export const getLibros = (
    req: Request,
    res: Response
) => {

    const libros = obtenerLibros();

    res.json(libros);

};
export const getLibroPorId = (
    req: Request,
    res: Response
) => {

    const id = Number(req.params.id);

    const libro = buscarLibroPorId(id);

    if (!libro) {
        return res.status(404).json({
            mensaje: 'Libro no encontrado'
        });
    }

    res.json(libro);

};
export const crearLibro = (
    req: Request,
    res: Response
) => {

    const datos: CrearLibroDTO = req.body;

    const libro = registrarLibro(datos);

    res.status(201).json(libro);

};