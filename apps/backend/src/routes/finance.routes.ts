import { Router } from 'express';
import { InvoiceController } from '../controllers/finance/invoice.controller';
import { ExpenseController } from '../controllers/finance/expense.controller';
import { BudgetController } from '../controllers/finance/budget.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const invoices = new InvoiceController();
const expenses = new ExpenseController();
const budgets = new BudgetController();

router.use(authenticate);

router.get('/invoices', invoices.list);
router.post('/invoices', invoices.create);
router.get('/invoices/:id', invoices.getById);
router.patch('/invoices/:id', invoices.update);
router.post('/invoices/:id/send', invoices.send);
router.post('/invoices/:id/mark-paid', invoices.markPaid);

router.get('/expenses', expenses.list);
router.post('/expenses', expenses.create);
router.get('/expenses/:id', expenses.getById);
router.patch('/expenses/:id/approve', expenses.approve);
router.patch('/expenses/:id/reject', expenses.reject);

router.get('/budgets', budgets.list);
router.post('/budgets', budgets.create);
router.get('/budgets/:id', budgets.getById);
router.patch('/budgets/:id', budgets.update);

export default router;
