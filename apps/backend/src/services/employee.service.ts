import { EmployeeRepository } from '@/repositories/employee.repository';
import { CreateEmployeeDTO, UpdateEmployeeDTO, ListEmployeesQueryDTO } from '@/dtos/employee.dto';
import { Prisma } from '@prisma/client';

export class EmployeeService {
  private repository: EmployeeRepository;

  constructor() {
    this.repository = new EmployeeRepository();
  }

  async createEmployee(data: CreateEmployeeDTO) {
    // Check if email already exists
    const existingEmployee = await this.repository.findByEmail(data.email);
    if (existingEmployee) {
      throw new Error('Employee with this email already exists');
    }

    return this.repository.create({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      jobTitle: data.jobTitle,
      department: data.department,
      country: data.country,
      salary: new Prisma.Decimal(data.salary),
      currency: data.currency,
      employmentType: data.employmentType,
      joiningDate: data.joiningDate,
      status: data.status,
    });
  }

  async getEmployee(id: string) {
    const employee = await this.repository.findById(id);
    if (!employee) {
      throw new Error('Employee not found');
    }
    return employee;
  }

  async listEmployees(query: ListEmployeesQueryDTO) {
    const where: Prisma.EmployeeWhereInput = {
      AND: [
        query.search
          ? {
              OR: [
                { firstName: { contains: query.search, mode: 'insensitive' } },
                { lastName: { contains: query.search, mode: 'insensitive' } },
                { email: { contains: query.search, mode: 'insensitive' } },
                { jobTitle: { contains: query.search, mode: 'insensitive' } },
              ],
            }
          : {},
        query.country ? { country: query.country } : {},
        query.department ? { department: query.department } : {},
      ],
    };

    const orderBy: Prisma.EmployeeOrderByWithRelationInput = {
      [query.sortBy]: query.sortOrder,
    };

    return this.repository.findMany(query.skip, query.take, where, orderBy);
  }

  async updateEmployee(id: string, data: UpdateEmployeeDTO) {
    const employee = await this.repository.findById(id);
    if (!employee) {
      throw new Error('Employee not found');
    }

    // If email is being updated, check for duplicates
    if (data.email && data.email !== employee.email) {
      const existingEmployee = await this.repository.findByEmail(data.email);
      if (existingEmployee) {
        throw new Error('Employee with this email already exists');
      }
    }

    return this.repository.update(id, {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      jobTitle: data.jobTitle,
      department: data.department,
      country: data.country,
      salary: data.salary ? new Prisma.Decimal(data.salary) : undefined,
      currency: data.currency,
      employmentType: data.employmentType,
      joiningDate: data.joiningDate,
      status: data.status,
    });
  }

  async deleteEmployee(id: string) {
    const employee = await this.repository.findById(id);
    if (!employee) {
      throw new Error('Employee not found');
    }

    return this.repository.delete(id);
  }
}
