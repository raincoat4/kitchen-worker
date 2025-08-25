'use client'

import { useRouter} from 'next/navigation'

export default function HomePage() {
  const router = useRouter();

  const goToLogin = () => {
    router.push('/login')
  }

  return (
    <>
    <div>hello welcome to kitchen worker</div>
    <button onClick={goToLogin}>Login</button>
    </>
  )
}