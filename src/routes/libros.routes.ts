import { Router } from 'express';
import { getLibros, getLibroPorId, crearLibro } from '../controllers/libros.controller';

const router = Router();

router.get('/libros', getLibros);
router.get('/libros/:id', getLibroPorId);
router.post('/libros', crearLibro);
export default router;