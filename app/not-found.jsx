// Shown when someone opens a page that doesn't exist
export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>404 – Page not found</h1>
      <p style={{ marginTop: '1rem' }}>
        <a href="/" style={{ textDecoration: 'underline' }}>
          Back to home
        </a>
      </p>
    </div>
  )
}