const ContactForm = () => {
  return (
    <div className="bg-base-100 shadow-lg rounded-xl p-9 space-y-5 h-full" >
      <h2 className="text-3xl font-semibold text-[#3b25c1] uppercase">Contact Us</h2>

      <input type="text" placeholder="Your Name" className="input input-bordered w-full" />
      <input type="email" placeholder="Your Email" className="input input-bordered w-full" />
      <textarea className="textarea textarea-bordered w-full h-32" placeholder="Your Description"></textarea>

      <button className="btn btn-primary w-full">Submit</button>
    </div>
  )
}

export default ContactForm
