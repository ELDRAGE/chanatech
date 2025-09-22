import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";

// ✅ Define type for form data
interface FormData {
  fullname: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [formData, setFormData] = useState<FormData>({
    fullname: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");

  // ✅ Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("https://chanatech-africa.org/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({
          fullname: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus(`❌ ${data.error || "Something went wrong"}`);
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to send message.");
    }
  };

  // ✅ Contact info
  const contactInfo = [
    {
      icon: <PhoneIcon className="w-5 h-5 text-blue-500" />,
      title: "Phone",
      details: ["+260 956 343 466", "+260 966 344 117"],
    },
    {
      icon: <PhoneIcon className="w-5 h-5 text-blue-500" />,
      title: "WhatsApp",
      details: ["+260 967 532 633"],
    },
    {
      icon: <MailIcon className="w-5 h-5 text-blue-500" />,
      title: "Email",
      details: ["chanatechconltd@gmail.com"],
    },
    {
      icon: <MapPinIcon className="w-5 h-5 text-blue-500" />,
      title: "Location",
      details: [
        "Plot 2334/M off Leopards Hill Road",
        "Woodlands Extension LUSAKA",
      ],
    },
  ];

  // ✅ Form fields
  const formFields: { id: keyof FormData; label: string; type: string }[] = [
    { id: "fullname", label: "Full Name", type: "text" },
    { id: "email", label: "Email Address", type: "email" },
    { id: "phone", label: "Phone Number", type: "tel" },
    { id: "subject", label: "Subject", type: "text" },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Contact <span className="text-[#3782ff]">Us</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#3782ff] mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            Get in touch with our team for inquiries, quotes, or to discuss how
            we can help with your next project.
          </p>
        </motion.div>

        {/* Grid with form + contact info */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact form */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                {formFields.map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}
              </div>

              {/* Message field */}
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md font-medium transition-colors"
              >
                Send Message
              </button>

              {/* Status message */}
              {status && <p className="mt-4 text-gray-700">{status}</p>}
            </form>
          </motion.div>

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0 mt-1">{item.icon}</div>
                  <div className="ml-4">
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    {item.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="h-64 bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122442.85092639312!2d28.24973274179687!3d-15.425336499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19408b61aeacfd35%3A0x1ee9f69fec3addbe!2sWoodlands%2C%20Lusaka%2C%20Zambia!5e0!3m2!1sen!2sus!4v1651234567890!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Chanatech Contractors location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
