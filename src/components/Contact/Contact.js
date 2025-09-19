 import React from 'react';
 import './Contact.css';
 const Contact = () => {


    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "9f5eecb4-9dc7-4a54-95dc-a77a2f9b83ac");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
    }
  }; 



   return (
     <div id='contact' className='contact'>
        <div className="contact-title">
            <h2>Get in touch</h2> 
            <img src="" alt=""/>
        </div>
        <div className="contact-section">
            <div className="contact-left">
            <h2>Let's talk</h2>
            <p>I am currently avalible to take on new project,so feel free to send me a message about anything that you want me to work on.you can contact anytime. </p>
            <div className="contact-deatails">
                <div className="contact-detail">
                    <p>📧 yarramaddureddyprasadreddy@gmail.com</p>

                </div>
                <div className="contact-detail">
                    <p>📞 6300587953</p>
                </div>
                <div className="contact-detail">
                    <p>📍 AP,India</p>
                </div>
            </div>
            </div>
            <form onSubmit={onSubmit} className="contact-right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name='name'/>
                <label htmlFor=''>Your Email</label>
                <input type='email' placeholder='Enter your email' name='email'/>
                <label htmlFor=''>Write your message here</label>
                <textarea name='message' rows="8" placeholder='Enter your message'></textarea>
                <button type='submit' className='contact-submit'>Submit now</button>
            </form>

        </div>

     </div>
   )
 }
 
 export default Contact