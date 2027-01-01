import React, { useState } from 'react';
import '../contact-wide.css';

const Contact = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
      // Netlify Forms integration - the form will be processed by Netlify
      // When deployed to Netlify, this will automatically handle form submissions
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (response.ok) {
        setSuccess(true);
        form.reset();

        // TODO: Zapier Integration
        // After setting up Zapier webhook, add the webhook URL here
        // This will trigger an automated thank-you email to the form submitter
        /*
        await fetch('YOUR_ZAPIER_WEBHOOK_URL', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
          })
        });
        */
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      const messageBox = document.createElement('div');
      messageBox.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]';
      messageBox.innerHTML = `
        <div class="bg-white p-8 rounded-lg shadow-xl text-center">
          <h3 class="text-xl font-bold text-red-600 mb-4">Error!</h3>
          <p class="text-gray-700 mb-6">Submission failed. Try again later.</p>
          <button class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onclick="this.parentNode.parentNode.remove()">Close</button>
        </div>
      `;
      document.body.appendChild(messageBox);
      console.error(error);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 lg:px-12 bg-transparent text-slate-100 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="contact-wide w-full max-w-none animate-fade-in-up">
          <h2>Let's Connect &amp; Collaborate</h2>
          <p>
            I'm always open to discussing opportunities or just chatting tech. Reach out below!
          </p>

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden" hidden>
              <label>
                Leave this field empty. <input name="bot-field" tabIndex="-1" autoComplete="off" />
              </label>
            </p>

            <div>
              <div>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  required
                />
              </div>
            </div>

            <div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="What would you like to discuss?"
                  required
                ></textarea>
              </div>
              <div>
                <button type="submit">Send message</button>
                {success && (
                  <div className="text-emerald-400 text-center font-semibold mt-4">
                    Message sent successfully!
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-16 text-center w-full">
        <h3 className="text-3xl font-bold text-white mb-8">My Socials</h3>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/prathvi-singh-thakur-bba493333/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#0077B7]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/linkedin.svg" alt="LinkedIn" className="w-8 h-8 object-contain" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Prathvi321"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-white/40 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/github.svg" alt="GitHub" className="w-8 h-8 object-contain" />
          </a>

          {/* Hugging Face */}
          <a
            href="https://huggingface.co/Prathvi892"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hugging Face"
            title="Hugging Face"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#FFD21E]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/huggingface.svg" alt="Hugging Face" className="w-8 h-8 object-contain" />
          </a>

          {/* LeetCode */}
          <a
            href="https://leetcode.com/u/Prathvi321/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            title="LeetCode"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#FFA116]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/leetcode.svg" alt="LeetCode" className="w-8 h-8 object-contain" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/prathvithakur21?igsh=NW9tZGw3ZW9jNnZi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#DE5F4B]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/instagram.svg" alt="Instagram" className="w-8 h-8 object-contain" />
          </a>

          {/* X */}
          <a
            href="https://x.com/PrathviThakur21"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            title="X"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-white/40 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/x.svg" alt="X" className="w-8 h-8 object-contain" />
          </a>

          {/* Reddit */}
          <a
            href="https://www.reddit.com/user/Antique_Charge_3027/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reddit"
            title="Reddit"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#FF4500]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/reddit.svg" alt="Reddit" className="w-8 h-8 object-contain" />
          </a>

          {/* Phone */}
          <a
            href="tel:+918962685091"
            aria-label="Call Me"
            title="Call Me"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-[#22C55E]/70 hover:bg-white/[0.12] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 backdrop-blur-md"
          >
            <img src="/assets/socials/call.svg" alt="Call Me" className="w-8 h-8 object-contain" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;