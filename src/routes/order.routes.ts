import { Router } from 'express';
import { createOrderHandler, listOrders } from '../controllers/order.controller';
import { authGuard } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', authGuard, listOrders);
router.post('/', authGuard, createOrderHandler);

export default router;