import { Router } from 'express';
import { EmployeeController } from '@/controllers/employee.controller';

const router = Router();
const controller = new EmployeeController();

/**
 * @route   GET /api/employees
 * @desc    List all employees with pagination, filtering, and sorting
 * @query   skip, take, search, country, department, sortBy, sortOrder
 * @access  Public
 */
router.get('/', (req, res) => controller.list(req, res));

/**
 * @route   POST /api/employees
 * @desc    Create a new employee
 * @body    CreateEmployeeDTO
 * @access  Public
 */
router.post('/', (req, res) => controller.create(req, res));

/**
 * @route   GET /api/employees/:id
 * @desc    Get an employee by ID
 * @param   id
 * @access  Public
 */
router.get('/:id', (req, res) => controller.getById(req, res));

/**
 * @route   PUT /api/employees/:id
 * @desc    Update an employee
 * @param   id
 * @body    UpdateEmployeeDTO
 * @access  Public
 */
router.put('/:id', (req, res) => controller.update(req, res));

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete an employee
 * @param   id
 * @access  Public
 */
router.delete('/:id', (req, res) => controller.delete(req, res));

export default router;
