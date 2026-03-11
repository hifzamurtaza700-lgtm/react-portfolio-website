import React, { useRef } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    const publicKey = "s6TTViar0vakb5Zox";
    const serviceId = "service_2af9evp";
    const templateId = "template_yb364xm";

    emailjs.sendForm(serviceId, templateId, form.current, {
      publicKey: publicKey
    })
    .then(() => {
      alert("Message Sent Successfully ✅");
      form.current.reset();
    })
    .catch((error) => {
      console.log("FAILED...", error);
    });
  };

  return (
    <div id="Contact" className='w-full h-screen flex justify-center items-center p-4 bg-[#08192f] text-gray-300'>
      
      <form ref={form} onSubmit={sendEmail} className='flex flex-col max-w-[600px] w-full'>
        
        <div className='pb-8'>
          <p className='text-4xl font-bold inline border-b-4 border-pink-600 text-gray-100'>
            Contact
          </p>

          <p className='text-gray-300 py-4'>
            // Submit the form below or shoot me an email - hifzamurtaza700@gmail.com
          </p>
        </div>

        <input
          className='bg-[#ccd6f6] p-2 text-black'
          type="text"
          placeholder='Name'
          name='from_name'
          required
        />

        <input
          className='my-4 p-2 bg-[#ccd6f6] text-black'
          type="email"
          placeholder='Email'
          name='from_email'
          required
        />

        <textarea
          className='bg-[#ccd6f6] p-2 text-black'
          name="message"
          rows="10"
          placeholder='Message'
          required
        ></textarea>

        <input type="hidden" name="to_name" value="Hifza" />
        <input type="hidden" name="to_email" value="hifzamurtaza700@gmail.com" />

        <button className='text-white border-2 hover:bg-pink-600 hover:border-pink-600 px-4 py-3 my-8 mx-auto flex items-center'>
          Lets Collaborate
        </button>

      </form>

    </div>
  )
}

export default Contact