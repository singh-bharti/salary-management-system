import { Request, Response } from 'express';
import { EmployeeService } from '@/services/employee.service';
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  listEmployeesQuerySchema,
} from '@/dtos/employee.dto';
import { ZodError } from 'zod';

const employeeService = new EmployeeService();

export class EmployeeController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const validatedData = createEmployeeSchema.parse(req.body);
      const employee = await employeeService.createEmployee(validatedData);
      res.status(201).json({ success: true, data: employee });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors,
        });
      } else if (error instanceof Error) {
        res.status(400).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const employee = await employeeService.getEmployee(id);
      res.status(200).json({ success: true, data: employee });
    } catch (error) {
      if (error instanceof Error && error.message === 'Employee not found') {
        res.status(404).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
    }
  }

  async list(req: Request, res: Response): Promise<void> {
    try {
      const validatedQuery = listEmployeesQuerySchema.parse(req.query);
      const result = await employeeService.listEmployees(validatedQuery);
      res.status(200).json({
        success: true,
        data: result.employees,
        pagination: {
          total: result.total,
          skip: result.skip,
          take: result.take,
        },
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors,
        });
      } else {
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const validatedData = updateEmployeeSchema.parse(req.body);
      const employee = await employeeService.updateEmployee(id, validatedData);
      res.status(200).json({ success: true, data: employee });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          message: 'Validation error',
          errors: error.errors,
        });
      } else if (error instanceof Error) {
        if (error.message === 'Employee not found') {
          res.status(404).json({ success: false, message: error.message });
        } else {
          res.status(400).json({ success: false, message: error.message });
        }
      } else {
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await employeeService.deleteEmployee(id);
      res.status(200).json({ success: true, message: 'Employee deleted successfully' });
    } catch (error) {
      if (error instanceof Error && error.message === 'Employee not found') {
        res.status(404).json({ success: false, message: error.message });
      } else {
        res.status(500).json({ success: false, message: 'Internal server error' });
      }
    }
  }
}
