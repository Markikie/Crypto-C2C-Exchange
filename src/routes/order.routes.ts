import { Router } from 'express';
import { createOrder, listOrders } from '../controllers/order.controller';
import { authGuard } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authGuard, listOrders);
router.post('/', authGuard, createOrder);

export default router;