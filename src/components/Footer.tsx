import '../App.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} RooKitchen. All rights reserved.</p>
        <p>Made with ❤️ by vgRunner & Roo Code</p>
      </div>
    </footer>
  )
}

export default Footer