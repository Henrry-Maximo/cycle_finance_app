import { Expense, Prisma } from "@/generated/prisma/client";
import { ExpenseCreateInput } from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";

import { ExpensesRepository } from "../expenses-repository";

export class PrismaExpensesRepository implements ExpensesRepository {
  async create(data: ExpenseCreateInput) {
    const { price, ...rest } = data;

    const expense = await prisma.expense.create({
      data: {
        ...rest,
        price: Math.round(price * 100),
      },
    });

    return {
      ...expense,
      price: expense.price / 100,
    };
  }

  async findById(id: string) {
    const expense = await prisma.expense.findUnique({
      where: {
        id,
      },
    });

    return expense;
  }

  async findManyByUserIdGrouped(id: string): Promise<Expense[]> {
    const expensesList = await prisma.expense.findMany({
      where: {
        user_id: {
          equals: id,
        },
      },
    });

    const expenses = expensesList.map((expense) => {
      return {
        ...expense,
        price: expense.price / 100,
      };
    });

    return expenses;
  }

  async findManyByUserId(
    user_id: string,
    from: Date,
    to: Date,
    perPage: number,
    pageIndex: number,
    expenseId?: string,
    expenseName?: string,
    categoryName?: string,
  ) {
    const expensesUser = await prisma.expense.findMany({
      skip: pageIndex * perPage,
      take: perPage,
      where: {
        user_id: {
          equals: user_id,
        },
        ...(expenseId && {
          id: {
            equals: expenseId,
          },
        }),
        ...(expenseName && {
          title: {
            contains: expenseName,
            mode: "insensitive",
          },
        }),
        ...(categoryName && {
          category: {
            title: {
              contains: categoryName,
              mode: "insensitive",
            },
          },
        }),
        ...((from || to) && {
          created_at: {
            gte: from,
            lte: to,
          },
        }),
      },
      orderBy: {
        created_at: "desc", // mais recente
      },
    });

    const expenses = expensesUser.map((expense) => {
      return {
        ...expense,
        price: expense.price / 100,
      };
    });

    return expenses;
  }

  async findManyByUserIdInPeriod(userId: string, from: Date, to: Date) {
    const expensesList = await prisma.expense.findMany({
      where: {
        user_id: userId,
        created_at: {
          gte: from,
          lte: to,
        },
      },
    });

    const expenses = expensesList.map((expense) => {
      return {
        ...expense,
        price: expense.price / 100,
      };
    });

    return expenses;
  }

  async countByUserId(userId: string, expenseName: string) {
    const countRecords = await prisma.expense.count({
      where: {
        title: {
          contains: expenseName,
          mode: "insensitive",
        },
        user_id: {
          equals: userId,
        },
      },
    });

    return countRecords;
  }

  async update(
    id: string,
    data: Omit<Prisma.ExpenseUpdateInput, "id" | "user" | "created_at">,
  ) {
    const { price, ...rest } = data;
    const expense = await prisma.expense.update({
      where: {
        id,
      },
      data: {
        ...rest,
        ...(price && { price: Math.round(Number(price)) * 100 }),
      },
    });

    return expense;
  }

  async delete(id: string) {
    await prisma.expense.delete({
      where: {
        id,
      },
    });

    return null;
  }

  async deleteByUserId(userId: string) {
    await prisma.expense.deleteMany({
      where: {
        user_id: userId,
      },
    });
  }
}
