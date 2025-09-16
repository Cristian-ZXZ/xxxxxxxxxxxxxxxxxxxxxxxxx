import { Router } from 'express';
import { getBooks, createBook, deleteBook, updateBook,   } from '../controllers/books.ts';


const router: Router = Router();

// NOTA: como este archivo se monta en /books desde router/index,
// aquí definimos rutas relativas (/, /:id).
router.get('/:id', (req, res) => getBooks(req, res));
router.post('/:id', (req, res) => createBook(req, res));
router.delete('/:id', (req, res) => deleteBook(req, res));
router.put('/:id',(req, res) => updateBook(req, res ))



export { router };
