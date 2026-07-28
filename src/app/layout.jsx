import './globals.css'

export const metadata = {
  title: 'Hamzah Ahmad — Senior Full-Stack Developer',
  description: 'Transforming complex problems into elegant, scalable solutions.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
