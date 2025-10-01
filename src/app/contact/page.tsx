'use client'

const Contact = () => {
  return (
    <div className="page">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-text">
        Let’s collaborate! Reach us at{' '}
        <strong>support@technova.com</strong> or call <strong>(123) 555-6789</strong>.
      </p>
      <img
        src="/tech-contact.jpg"
        alt="Contact TechNova"
        className="page-image"
      />
    </div>
  )
}

export default Contact
