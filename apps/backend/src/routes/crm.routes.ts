import { Router } from 'express';
import { LeadController } from '../controllers/crm/lead.controller';
import { ContactController } from '../controllers/crm/contact.controller';
import { DealController } from '../controllers/crm/deal.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const leads = new LeadController();
const contacts = new ContactController();
const deals = new DealController();

router.use(authenticate);

router.get('/leads', leads.list);
router.post('/leads', leads.create);
router.get('/leads/:id', leads.getById);
router.patch('/leads/:id', leads.update);
router.delete('/leads/:id', leads.remove);

router.get('/contacts', contacts.list);
router.post('/contacts', contacts.create);
router.get('/contacts/:id', contacts.getById);
router.patch('/contacts/:id', contacts.update);
router.delete('/contacts/:id', contacts.remove);

router.get('/deals', deals.list);
router.post('/deals', deals.create);
router.get('/deals/:id', deals.getById);
router.patch('/deals/:id', deals.update);
router.delete('/deals/:id', deals.remove);
router.patch('/deals/:id/stage', deals.updateStage);

export default router;
