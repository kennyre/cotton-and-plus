import React from 'react'
import { Poppins, Roboto } from 'next/font/google'

// Paleta Taller: fuente única de verdad de los colores, radios y tipografías.
import '../../../brand/tokens.css'
import './styles.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-roboto',
})

export const metadata = {
  description: 'Prendas de algodón hechas en nuestro taller y ropa deportiva a buen precio.',
  title: 'Cotton and Plus',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="es" className={`${poppins.variable} ${roboto.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
