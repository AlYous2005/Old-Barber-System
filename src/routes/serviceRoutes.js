const express = require('express');
const router = express.Router();

const {
  getServicesByBarber,
  createNewService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');

router.get('/:barberId', getServicesByBarber);

router.post('/', createNewService);

router.patch('/:id', updateService);

router.delete('/:id', deleteService);

module.exports = router;