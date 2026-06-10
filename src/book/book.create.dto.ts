import z from 'zod';

export const CreateBookSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  author: z.string().min(2, 'Author must be at least 2 characters'),
  price: z.coerce.number().positive('Price must be positive'),
  publishedYear: z.coerce.number().min(1000, 'Invalid year'),
});

export type CreateBookDto = z.infer<typeof CreateBookSchema>;