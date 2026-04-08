import React from 'react'
import './Contact.css'
function Contact() {
  return (
    <div className='contact'>
      <form action="https://formspree.io/f/xbdpbqnl" method='post'>
        <h1>Contact Us</h1>
        <input type="text" name='name' placeholder='Enter Your Name' required />
        <input type="email" name='email' placeholder='Enter Your Email' required/>
        <textarea name="message" placeholder='Message' required></textarea>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Contact
