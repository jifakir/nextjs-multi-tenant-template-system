// app/[username]/not-found.tsx - Not found page for App Router

import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Tenant Not Found</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        The tenant you're looking for doesn't exist or is not active.
      </p>
      <Link 
        href="/"
        style={{
          padding: '1rem 2rem',
          background: '#0070f3',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px'
        }}
      >
        Go Home
      </Link>
    </div>
  );
}

