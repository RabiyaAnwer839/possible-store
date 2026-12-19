"use client";
import { useState } from "react";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send the form data to your email or backend here
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <main className="contact-page">
      <div className="contact-left">
        <h1>Contact Us</h1>

        <div className="contact-item">
          <Mail size={42} strokeWidth={1} />
          <div>
            <h3>Email us</h3>
            <a href="mailto:Bui.possible@outlook.com">Bui.possible@outlook.com</a>
          </div>
        </div>

        <div className="contact-item">
          <Phone size={42} strokeWidth={1} />
          <div>
            <h3>Call us</h3>
            <a href="tel:03006782013">0300-6782013</a>
          </div>
        </div>
      </div>

      <div className="contact-card">
        <h2>Get In Touch For Enquires &amp; Offers</h2>
        <p>
          Have Questions Or Feedback? BuiPossible Is Here To Help! Contact Us
          Using The Form Below, And Our Team Will Get Back To You Soon.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="contact-field">
            <input type="text" name="name" placeholder="Name" required />
            <span className="required">*</span>
          </div>

          <div className="contact-field">
            <input type="email" name="email" placeholder="Email" required />
            <span className="required">*</span>
          </div>

          <div className="contact-field">
            <textarea name="comment" placeholder="Comment" rows={3} required />
            <span className="required">*</span>
          </div>

          <label className="contact-check">
            <input type="checkbox" name="save" />
            Save my name, email, and website in this browser.
          </label>

          <button type="submit" className="contact-send">SEND</button>

          {sent && (
            <p className="contact-success">
              Thanks for contacting us! We will get back to you soon.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}