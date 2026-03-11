import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CategorySchema, type CategoryData, ProductTypeEnum } from '../schema/category'
import { Image as ImageIcon, Plus, UploadCloud, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'

export function CategoryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryData>({
    resolver: zodResolver(CategorySchema),
  })

  const onSubmit = async (data: CategoryData) => {
    setIsSubmitting(true)
    try {
      // Simulate API Call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Category Created:', data)
      toast.success('Category created successfully!')
      reset()
    } catch (error) {
      toast.error('Failed to create category')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm w-full">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <Plus className="w-5 h-5" />
        <span className="font-semibold text-foreground tracking-wide">Add Category</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-xs font-bold text-muted-foreground uppercase mb-2">
            Name
          </label>
          <input
            {...register('name')}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring transition-colors"
            placeholder="e.g. PC Games"
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Product Type Field */}
        <div>
          <label className="block text-xs font-bold text-muted-foreground uppercase mb-2">
            Product Type
          </label>
          <div className="relative">
             <select
              {...register('product_type')}
              className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring appearance-none transition-colors"
            >
              {ProductTypeEnum.options.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
          {errors.product_type && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
              {errors.product_type.message}
            </p>
          )}
        </div>

        {/* Image Upload Area Dummy */}
        <div>
          <label className="block text-xs font-bold text-muted-foreground uppercase mb-2">
            Category Image
          </label>
          <div className="border-2 border-dashed border-border bg-background rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:border-primary/60 hover:bg-muted/40 transition-colors">
            <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
            <span className="text-sm font-medium text-muted-foreground">Click to upload JPG/PNG</span>
          </div>
        </div>

        {/* Description Field */}
        <div>
          <label className="block text-xs font-bold text-muted-foreground uppercase mb-2">
            Description
          </label>
          <textarea
            {...register('description')}
            rows={3}
            className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring transition-colors resize-none"
            placeholder="Short description..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-md transition-colors shadow-sm disabled:opacity-50 mt-4"
        >
          <Lock className="w-4 h-4" />
          Create Category
        </button>
      </form>
    </div>
  )
}
