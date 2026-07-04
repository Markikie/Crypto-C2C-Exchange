import { Router } from 'express';
import { transfer } from '../controllers/transfer.controller';
import { authGuard } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', authGuard, transfer);

export default router;