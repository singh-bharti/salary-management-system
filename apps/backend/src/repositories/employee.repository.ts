import { prisma } from '@/utils/prisma';
import { Prisma } from '@prisma/client';

export class EmployeeRepository {
  async create(data: Prisma.EmployeeCreateInput) {
    return prisma.employee.create({ data });
  }

  async findById(id: string) {
    return prisma.employee.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return prisma.employee.findUnique({ where: { email } });
  }

  async findMany(
    skip: number,
    take: number,
    where?: Prisma.EmployeeWhereInput,
    orderBy?: Prisma.EmployeeOrderByWithRelationInput
  ) {
    const [employees, total] = await Promise.all([
      prisma.employee.findMany({
        skip,
        take,
        where,
        orderBy: orderBy || { firstName: 'asc' },
      }),
      prisma.employee.count({ where }),
    ]);

    return {
      employees,
      total,
      skip,
      take,
    };
  }

  async update(id: string, data: Prisma.EmployeeUpdateInput) {
    return prisma.employee.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.employee.delete({ where: { id } });
  }

  async countByCountry(country: string) {
    return prisma.employee.count({ where: { country } });
  }

  async aggregateBySalary(where?: Prisma.EmployeeWhereInput) {
    return prisma.employee.aggregate({
      where,
      _min: { salary: true },
      _max: { salary: true },
      _avg: { salary: true },
    });
  }

  async getDistinctCountries() {
    return prisma.employee.findMany({
      distinct: ['country'],
      select: { country: true },
    });
  }

  async getDistinctDepartments() {
    return prisma.employee.findMany({
      distinct: ['department'],
      select: { department: true },
    });
  }

  async getDistinctJobTitles() {
    return prisma.employee.findMany({
      distinct: ['jobTitle'],
      select: { jobTitle: true },
    });
  }
}
