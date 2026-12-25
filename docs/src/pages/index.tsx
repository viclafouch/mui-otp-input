import React from 'react'
import { clsx } from 'clsx'
import { MuiOtpInput } from 'mui-one-time-password-input'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import Layout from '@theme/Layout'
import '@site/src/css/index.css'
import styles from './index.module.css'

const theme = createTheme({
  cssVariables: { colorSchemeSelector: '[data-theme="%s"]' },
  colorSchemes: { light: true, dark: true }
})

const colorSchemeOwnedByDocusaurus = {
  colorSchemeNode: null,
  storageManager: null
}

const Demo = () => {
  const [otp, setOtp] = React.useState('')

  return <MuiOtpInput length={6} value={otp} onChange={setOtp} />
}

const HomepageHeader = () => {
  const { siteConfig } = useDocusaurusContext()
  const logoUrl = useBaseUrl('/img/logo.svg')

  return (
    <main className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img src={logoUrl} alt="" height={100} />
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">
          An OTP input designed for the React library{' '}
          <Link href="https://mui.com">MUI</Link>.
        </p>
        <div className={styles.demo}>
          <ThemeProvider theme={theme} {...colorSchemeOwnedByDocusaurus}>
            <Demo />
          </ThemeProvider>
        </div>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started"
          >
            Get started
          </Link>
        </div>
      </div>
    </main>
  )
}

const Home = () => {
  const { siteConfig } = useDocusaurusContext()

  return (
    <Layout description={siteConfig.tagline}>
      <HomepageHeader />
    </Layout>
  )
}

// oxlint-disable-next-line import/no-default-export -- Docusaurus reads the default export of a page
export default Home
