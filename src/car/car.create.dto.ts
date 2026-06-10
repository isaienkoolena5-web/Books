import z from 'zod';
export const CreateCarSchema = z.object({
  brand: z.string().min(2, 'Brand must be at least 2 characters'),
  model: z.string().min(1, 'Model must be at least 2 characters'),
  price: z.coerce.number().positive('Price must be positive'),
  year: z.coerce.number().min(2000, 'Earliest year possible is 2000'),
});
export type CreateCarDto = z.infer<typeof CreateCarSchema>;

// "price": "2000"
// coerce - автоматическое преобразование типа