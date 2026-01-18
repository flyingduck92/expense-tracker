import { Button } from '@/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className='min-h-screen bg-linear-to-b from-slate-700 via-slate-600 to-slate-700'>
      <Button className='bg-primary text-primary-foreground'>
        Test Button
      </Button>
    </div>
  )
}
