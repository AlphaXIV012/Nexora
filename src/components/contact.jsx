import React from "react";
import { useState } from "react";
import emailjs from "emailjs-com";

const initialState = {
  name: "",
  email: "",
  message: "",
};

const contactRecipient = "clementpraize02@gmail.com";

const emailJsConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};

const isEmailJsConfigured = Object.values(emailJsConfig).every(
  (value) => value && !value.startsWith("YOUR_")
);

export const Contact = (props) => {
  const [{ name, email, message }, setState] = useState(initialState);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };
  const clearState = () => setState({ ...initialState });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isEmailJsConfigured) {
      const subject = encodeURIComponent(`Website inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );

      window.location.href = `mailto:${contactRecipient}?subject=${subject}&body=${body}`;
      setStatus("Opening your email app to send this message.");
      clearState();
      return;
    }

    emailjs
      .sendForm(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        e.target,
        emailJsConfig.publicKey
      )
      .then(
        () => {
          setStatus("Message sent successfully.");
          clearState();
        },
        () => {
          setStatus("Message could not be sent. Please try again later.");
        }
      );
  };
  return (
    <div>
      <section
        id="contact"
        className="bg-[linear-gradient(135deg,rgba(57,214,214,0.10),rgba(107,140,255,0.12)),#0d1322] px-6 py-[76px] md:py-[105px]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
            <div>
              <div className="mb-10">
                <h2 className="font-display text-4xl font-extrabold text-slate-50">
                  Get In Touch
                </h2>
                <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
                <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                  Tell us what you want to build, improve, or launch. We will
                  respond with practical next steps.
                </p>
              </div>
              <form name="sentMessage" validate onSubmit={handleSubmit}>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="min-h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-base text-slate-50 outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan focus:ring-4 focus:ring-cyan/15"
                        placeholder="Name"
                        required
                        value={name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div>
                    <div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="min-h-12 w-full rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-base text-slate-50 outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan focus:ring-4 focus:ring-cyan/15"
                        placeholder="Email"
                        required
                        value={email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5">
                  <textarea
                    name="message"
                    id="message"
                    className="min-h-36 w-full rounded-lg border border-white/10 bg-ink/70 px-4 py-3 text-base text-slate-50 outline-none transition duration-300 placeholder:text-slate-500 focus:border-cyan focus:ring-4 focus:ring-cyan/15"
                    rows="4"
                    placeholder="Message"
                    required
                    value={message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div
                  id="success"
                  className="mt-4 min-h-6 text-sm font-semibold text-cyan"
                  aria-live="polite"
                >
                  {status}
                </div>
                <button
                  type="submit"
                  className="mt-8 inline-flex items-center justify-center rounded-full border-2 border-slate-50 bg-transparent px-9 py-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-slate-50 transition duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className="rounded-lg border border-white/10 bg-panel/80 p-7 shadow-glass">
              <h3 className="mb-8 font-display text-2xl font-semibold text-slate-50">
                Contact Info
              </h3>
              <div className="space-y-7">
                <p className="leading-7 text-muted">
                  <span className="mb-2 block font-semibold text-slate-50">
                    <i className="fa fa-map-marker mr-3 text-cyan"></i> Address
                  </span>
                  {props.data ? props.data.address : "loading"}
                </p>
                <p className="leading-7 text-muted">
                  <span className="mb-2 block font-semibold text-slate-50">
                    <i className="fa fa-phone mr-3 text-cyan"></i> Phone
                  </span>{" "}
                  {props.data ? props.data.phone : "loading"}
                </p>
                <p className="leading-7 text-muted">
                  <span className="mb-2 block font-semibold text-slate-50">
                    <i className="fa fa-envelope-o mr-3 text-cyan"></i> Email
                  </span>{" "}
                  {contactRecipient}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-14 border-t border-white/10 pt-10 text-center">
            <ul className="flex justify-center gap-5">
              <li>
                <a
                  href={props.data ? props.data.facebook : "/"}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan/45 text-cyan transition duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <i className="fa fa-facebook"></i>
                </a>
              </li>
              <li>
                <a
                  href={props.data ? props.data.twitter : "/"}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan/45 text-cyan transition duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <i className="fa fa-twitter"></i>
                </a>
              </li>
              <li>
                <a
                  href={props.data ? props.data.youtube : "/"}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan/45 text-cyan transition duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <i className="fa fa-youtube"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <footer id="footer" className="border-t border-white/10 bg-[#05070d] px-6 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm leading-7 text-slate-500">
            &copy; 2026 Nexora Web Consultants. Web and mobile application
            delivery for growing organizations.
          </p>
        </div>
      </footer>
    </div>
  );
};
