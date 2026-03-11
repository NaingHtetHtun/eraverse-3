import { createFileRoute } from '@tanstack/react-router'
import { DashboardLayout } from '../components/DashboardLayout'
import { CategoryForm } from '../components/CategoryForm'
import { CategoryCard } from '../components/CategoryCard'

export const Route = createFileRoute('/')({ component: CategoriesDashboard })

function CategoriesDashboard() {
  // Mock data based on design
  const mockCategories = [
    {
      id: 1,
      name: 'AI Tools',
      productType: 'SUBSCRIPTION',
      productsCount: 0,
      description: 'Premium AI chatbots and image generators',
    },
    {
      id: 2,
      name: 'Gaming',
      productType: 'GAME',
      productsCount: 0,
      description: 'PC, Mobile, and Console game keys',
    },
    {
      id: 3,
      name: 'Streaming',
      productType: 'SUBSCRIPTION',
      productsCount: 6,
      description: 'Music and Video streaming services',
    },
    {
      id: 4,
      name: 'VPN & Security',
      productType: 'SUBSCRIPTION',
      productsCount: 0,
      description: 'Internet privacy and security tools',
    },
    {
      id: 5,
      name: 'Software',
      productType: 'SUBSCRIPTION',
      productsCount: 1,
      description: 'Productivity and creative software',
    },
    {
      id: 6,
      name: 'Gift Cards',
      productType: 'GIFT_CARD',
      productsCount: 0,
      description: 'Wallet top-ups and credits',
    },
  ]

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 h-full pb-8">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">Categories</h1>
          <p className="text-muted-foreground">
            Organize your products into sections with custom imagery.
          </p>
        </div>

        {/* Categories Content Split */}
        <div className="flex flex-col lg:flex-row gap-8 flex-1 items-start">
          {/* Left Column: Form */}
          <div className="w-full lg:w-[450px] shrink-0 sticky top-0">
            <CategoryForm />
          </div>

          {/* Right Column: Grid */}
          <div className="flex-1 w-full pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockCategories.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  name={cat.name}
                  productType={cat.productType}
                  productsCount={cat.productsCount}
                  description={cat.description}
                  onEdit={() => console.log('Edit', cat.id)}
                  onDelete={() => console.log('Delete', cat.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
