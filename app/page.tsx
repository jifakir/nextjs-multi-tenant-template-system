// app/page.tsx - Root page (for main domain)

import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Multi-Template SaaS Platform</h1>
        <p className={styles.subtitle}>
          Test different tenants using subdomain or path-based routing
        </p>
        
        <div className={styles.section}>
          <h2>Subdomain Routing</h2>
          <p>Access tenants using subdomains:</p>
          <ul className={styles.list}>
            <li>
              <a href="http://ecommerce.localhost:3000" target="_blank" rel="noopener noreferrer">
                ecommerce.localhost:3000
              </a>
              {' '}→ Template Seven (E-commerce)
            </li>
            <li>
              <a href="http://business.localhost:3000" target="_blank" rel="noopener noreferrer">
                business.localhost:3000
              </a>
              {' '}→ Template Two (Business)
            </li>
            <li>
              <a href="http://portfolio.localhost:3000" target="_blank" rel="noopener noreferrer">
                portfolio.localhost:3000
              </a>
              {' '}→ Template One (Portfolio)
            </li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h2>Path-Based Routing</h2>
          <p>Access tenants using paths:</p>
          <ul className={styles.list}>
            <li>
              <Link href="/john">/john</Link>
              {' '}→ Template One
            </li>
            <li>
              <Link href="/jane">/jane</Link>
              {' '}→ Template Two
            </li>
            <li>
              <Link href="/bob">/bob</Link>
              {' '}→ Template Seven
            </li>
          </ul>
        </div>
        
        <div className={styles.section}>
          <h2>Setup Instructions</h2>
          <p>To test subdomain routing locally, add to your <code>/etc/hosts</code> file:</p>
          <pre className={styles.code}>
{`127.0.0.1 ecommerce.localhost
127.0.0.1 business.localhost
127.0.0.1 portfolio.localhost`}
          </pre>
        </div>
      </div>
    </div>
  );
}

