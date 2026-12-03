import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

// Replaces the old `head` and `useNextSeoProps` from theme.config.tsx
export const metadata = {
  title: {
    default: 'Gatoling',
    template: '%s – Gatoling'
  },
  description: 'Learn English with Gatoling, your little travel buddy.',
  openGraph: {
    title: 'Gatoling',
    description: 'Learn English with Gatoling, your little travel buddy.'
  }
}

// Replaces `logo`, `project` and `chat` from theme.config.tsx
const navbar = (
  <Navbar
    logo={<span>Gatoling</span>}
    projectLink="https://github.com/shawwal/gatoling-web"
       chatLink="https://discord.gg/pG8GKcbc"
  >
    <></>
  </Navbar>
)

// Replaces `footer` from theme.config.tsx
const footer = <Footer>©2023 Gatoling - All rights reserved.</Footer>

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head>
  <></>
</Head>
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/shawwal/gatoling-web/tree/main"
          footer={footer}
        >
         {children ?? null}
        </Layout>
      </body>
    </html>
  )
}
