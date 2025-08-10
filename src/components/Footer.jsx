export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} Hilman. Semua hak dilindungi.</p>
      </div>
    </footer>
  )
}
