import Link from 'next/link'
import LegalPageLayout from '@/components/LegalPageLayout'
import CometGame from '@/components/CometGame'

export default function NotFound() {
  return (
    <LegalPageLayout title="Out of order" intro="That page is unplugged. This cabinet still works, so have a game on us.">
      <CometGame />
      <p className="mt-10"><Link href="/" className="btn btn-hot">Back to the arcade</Link></p>
    </LegalPageLayout>
  )
}
