import type { AppProps } from 'next/app'
import localFont from 'next/font/local'
import '@/styles/global.css'

const hostGrotesk = localFont({
  src: '../assets/host-grotesk-latin-wght-normal.woff2',
  weight: '300 800',
  display: 'swap',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={hostGrotesk.className}>
      <Component {...pageProps} />
    </div>
  )
}
