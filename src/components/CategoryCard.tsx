import { Edit, Trash2 } from 'lucide-react'

export interface CategoryCardProps {
  name: string
  productType: string
  productsCount: number
  description: string
  iconUrl?: string // Use placeholder if missing
  onEdit?: () => void
  onDelete?: () => void
}

export function CategoryCard({
  name,
  productType,
  productsCount,
  description,
  iconUrl,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex gap-4 hover:bg-muted/50 transition-colors group text-card-foreground">
      {/* Left Avatar / Icon Area */}
      <div className="w-12 h-12 shrink-0 bg-muted border border-border rounded-lg flex items-center justify-center overflow-hidden">
        {iconUrl ? (
          <img src={iconUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-primary/20" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold truncate pr-2">{name}</h3>
          
          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={onEdit}
              className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              title="Edit"
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2 mb-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-primary/10 text-primary border border-primary/20 uppercase">
            {productType}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-secondary text-secondary-foreground border border-secondary/20">
            {productsCount} Products
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-xs text-muted-foreground truncate mt-1">
          {description}
        </p>
      </div>
    </div>
  )
}
