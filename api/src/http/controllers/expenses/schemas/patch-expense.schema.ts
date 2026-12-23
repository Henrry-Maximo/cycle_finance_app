import z from "zod";

export const updateExpensesParamsSchema = z.object({
  id: z.uuid().meta({ example: "01a131f5-d211..." }),
});

export const patchExpenseBodySchema = z.object({
  title: z.string().optional().meta({ example: "pães" }),
  enterprise: z.string().optional().meta({ example: "mercado ceifa" }),
  description: z.string().optional().meta({ example: "pães frescos." }),
  cnpj: z.string().optional().meta({ example: "12.345.678/0001-99" }),
  source: z.string().optional().meta({ example: "Embu das Artes / São Paulo" }),
  price: z.number().optional().meta({ example: 10.52 }),
  card_last_digits: z.string().optional().meta({ example: "4108" }),
  category_id: z.string().optional().meta({ example: "01a131f5-d211..." }),
});

export const patchExpenseResponseSchema = {
  200: z
    .object({
      title: z.string().nullable().meta({ example: "pães" }),
      enterprise: z.string().nullable().meta({ example: "mercado ceifa" }),
      description: z.string().nullable().meta({ example: "pães frescos." }),
      cnpj: z
        .string()
        .nullable()
        .nullable()
        .meta({ example: "12.345.678/0001-99" }),
      source: z
        .string()
        .nullable()
        .meta({ example: "Embu das Artes / São Paulo" }),
      price: z.coerce.number().nullable().meta({ example: 10.52 }),
      card_last_digits: z
        .string()
        .min(1)
        .max(4)
        .nullable()
        .meta({ example: "1408" }),
      category_id: z.string().nullable().meta({ example: "01a12dd6-dc15..." }),
    })
    .describe("Expense update with successful."),
  404: z
    .object({
      message: z.string().meta({ example: "Resource not found." }),
    })
    .describe("Resource not found."),
  409: z
    .object({
      message: z.string().meta({ example: "Category already in use." }),
    })
    .describe("Category already in use."),
};
