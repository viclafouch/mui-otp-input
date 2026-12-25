import React from 'react'
import { clsx } from 'clsx'
import { MuiOtpInput } from 'mui-one-time-password-input'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import DocusaurusImageUrl from '@site/static/img/logo.svg'
import Layout from '@theme/Layout'
import '@site/src/css/index.css'
import styles from './index.module.css'

const HomepageHeader = () => {
  const { siteConfig } = useDocusaurusContext()
  const [otp, setOtp] = React.useState<string>('')

  const handleChange = (value: string) => {
    setOtp(value)
  }

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <DocusaurusImageUrl width={180} height={180} />
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          A One-Time Password input designed for the React library{' '}
          <Link target="_blank" href="https://mui.com">
            MUI
          </Link>
          .
        </p>
        <MuiOtpInput
          slotProps={{ textField: { placeholder: '-' } }}
          value={otp}
          length={6}
          onChange={handleChange}
        />
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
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
