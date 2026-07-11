import {Router} from 'express';
import { analyzeCode } from '../controllers/code.controller.js';

const router: Router = Router()


router.post('/analyze', analyzeCode)


export default router