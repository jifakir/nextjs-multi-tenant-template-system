// app/[username]/loading.tsx - Loading state for App Router

export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      fontSize: '1.5rem'
    }}>
      Loading tenant page...
    </div>
  );
}

