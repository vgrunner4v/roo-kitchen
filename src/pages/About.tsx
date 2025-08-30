import '../App.css'

function About() {
  return (
    <div className="about">
      <div className="about-header">
        <img src="/images/logo.png" alt="RooKitchen Logo" className="about-logo" />
        <h1>About RooKitchen</h1>
      </div>
      <p>Welcome to RooKitchen, your friendly recipe browser for delicious meals!</p>
      
      <p>RooKitchen was created to help home cooks discover and prepare amazing dishes
      with ease. Whether you're a beginner or an experienced chef, our collection of
      recipes has something for everyone.</p>
      
      <p>Our mission is to make cooking accessible, enjoyable, and stress-free for
      everyone. We believe that good food brings people together and creates lasting
      memories.</p>
      
      <div className="credit">
        <h2>Credits</h2>
        <p>Built with ❤️ by <strong>vgRunner & Roo Code</strong></p>
        <p>Thank you for using RooKitchen!</p>
      </div>
    </div>
  )
}

export default About