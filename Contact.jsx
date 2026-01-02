import React, { useState } from "react";
import "./contact.css";
import Swal from 'sweetalert2'

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const formData = new FormData(event.target);
    formData.append(
      "access_key",
      "b80e53e6-ab8a-4ef8-8f6e-a818a07b86f9"
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        Swal.fire({
          title: "Success 🎉",
          text: "Message sent successfully!",
          icon: "success",
          showConfirmButton: false,
          timer: 2500,
          backdrop: true,
          customClass: {
            popup: "swal-popup",
            title: "swal-title",
            htmlContainer: "swal-text",
          },
          showClass: {
            popup: "swal2-show animate-popup",
          },
          hideClass: {
            popup: "swal2-hide animate-hide",
          },
        });

        event.target.reset();
        setResult("");
      } else {
        Swal.fire("Error ❌", "Message not sent", "error");
      }
    } catch (error) {
      setResult("Network Error ❌");
      console.error(error);
    }
  };

  return (
    <section className="contact">
      <form onSubmit={onSubmit}>
        <h2>Contact Form</h2>

        {/* Hidden fields (recommended) */}
        <input type="hidden" name="subject" value="New Contact Message" />
        <input type="hidden" name="from_name" value="React Contact Form" />

        <div className="input-box">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            className="field"
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="input-box">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            className="field"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="input-box">
          <label>Your Message</label>
          <textarea
            name="message"
            className="field mess"
            placeholder="Enter your message"
            required
          ></textarea>
        </div>

        <button type="submit">Send Message</button>

        {/* Status Message */}
        {result && <p className="result-text">{result}</p>}
      </form>
    </section>
  );
};

export default Contact;