import { z } from 'zod';

// We can define product type enum or strings based on backend
export const ProductTypeEnum = z.enum(['Subscription', 'Game', 'Gift Card', 'VPN & Security', 'Software']);

export const CategorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  product_type: z.string().min(1, 'Product type is required'),
  description: z.string().optional(),
  // Assuming frontend handles image upload independently or passes form data
  image_url: z.string().optional(),
});

export type CategoryData = z.infer<typeof CategorySchema>;
