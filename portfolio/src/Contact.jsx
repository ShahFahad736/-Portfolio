import React, { useRef, useState } from 'react';
import './Contact.css'
import emailjs from '@emailjs/browser'; // '@emailjs/browser' use karna behtar hai

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    emailjs.sendForm(
      'YOUR_SERVICE_ID',   // EmailJS Service ID
      'YOUR_TEMPLATE_ID',  // EmailJS Template ID
      form.current,        // Form reference
      'YOUR_PUBLIC_KEY'    // Aapki Public Key (Account section se milegi)
    )
    .then((result) => {
        console.log(result.text);
        setStatus('Message Sent Successfully!');
        e.target.reset(); // Form clear karne ke liye
    }, (error) => {
        console.log(error.text);
        setStatus('Failed to send. Please try again.');
    });
  };

  return (
    <section className='Contact-section' id="Contact">
      <h2 className='title'>Contact <span>Me</span></h2>
      <div className='text-container'>
        <div className='text-info'>
          <h3>Let's Build Something</h3>
          <p>Project hai ya job opportunity.Message kar de.</p>
          <div className='info-item'>
            <span>✉</span>
            <p>sf1751247@gmail.com</p>

          </div>

        </div>
      </div>
      <form className="contact-Form" ref={form} onSubmit={sendEmail}>
        <input type="text" name="user_name" placeholder="Name" required />
        <input type="email" name="user_email" placeholder="Email" required />
        <textarea name="message" placeholder="Message" required />
        <button className='btn' type="submit">Send</button>
      </form>
      <p>{status}</p>
    </section>
  );
};

export default Contact;
