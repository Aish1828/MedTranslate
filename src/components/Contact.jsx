import React, { useState } from "react";
  import { supabase } from "../supabaseClient";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let fileUrl = "";

    try {
      // 1. Upload file if exists
      if (file) {
        const fileName = Date.now() + "-" + file.name;

        const { error: uploadError } = await supabase
          .storage
          .from("medical-reports")
          .upload(fileName, file);

        if (uploadError) {
          alert("File upload failed");
          return;
        }

        const { data } = supabase
          .storage
          .from("medical-reports")
          .getPublicUrl(fileName);

        fileUrl = data.publicUrl;
      }

      // 2. Save form data
      const { error: dbError } = await supabase
        .from("contacts")
        .insert([
          {
            name,
            email,
            message,
            report_url: fileUrl,
          },
        ]);

      if (dbError) {
        console.log(dbError);
        alert("Something went wrong");
      } else {
        alert("Message sent successfully!");

        // clear form
        setName("");
        setEmail("");
        setMessage("");
        setFile(null);
      }
    } catch (err) {
      console.log(err);
      alert("Error submitting form");
    }
  };

  return (
    <section className="py-36 bg-gradient-to-br from-slate-50 via-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-24">
          <h2 className="text-6xl font-bold text-gray-800 mb-6">
            Contact Us
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-9">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT SIDE */}
          <div className="flex flex-col gap-12">

            <div className="bg-white rounded-[40px] p-10 shadow-xl flex items-center gap-8">
              <div className="w-24 h-24 rounded-3xl bg-blue-600 flex justify-center items-center text-white">
                <FaEnvelope size={35} />
              </div>
              <div>
                <h3 className="text-3xl font-bold">Email</h3>
                <p className="text-xl text-gray-500">
                  support@medtranslate.com
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[40px] p-10 shadow-xl flex items-center gap-8">
              <div className="w-24 h-24 rounded-3xl bg-blue-600 flex justify-center items-center text-white">
                <FaPhoneAlt size={35} />
              </div>
              <div>
                <h3 className="text-3xl font-bold">Phone</h3>
                <p className="text-xl text-gray-500">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[40px] p-10 shadow-xl flex items-center gap-8">
              <div className="w-24 h-24 rounded-3xl bg-blue-600 flex justify-center items-center text-white">
                <FaMapMarkerAlt size={35} />
              </div>
              <div>
                <h3 className="text-3xl font-bold">Location</h3>
                <p className="text-xl text-gray-500">
                  Mumbai, Maharashtra, India
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-white rounded-[50px] p-16 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-20 px-8 text-xl rounded-3xl border-2 border-gray-200 bg-slate-50 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-20 px-8 text-xl rounded-3xl border-2 border-gray-200 bg-slate-50 outline-none focus:border-blue-600"
              />

              <textarea
                rows="8"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[250px] px-8 py-6 text-xl rounded-3xl border-2 border-gray-200 bg-slate-50 resize-none outline-none focus:border-blue-600"
              />

              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />

              <button
                type="submit"
                className="h-20 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-2xl font-bold hover:scale-105 transition duration-300 shadow-lg"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;