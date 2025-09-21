const ContactForm = () => {
  return (
    <div className="bg-gray-800/20 p-4 sm:p-8 rounded-4xl text-xs">
      <form
        action="https://formsubmit.co/usedemo.me@gmail.com"
        method="POST"
        id="contactForm"
        className="space-y-4"
      >
        <div>
          <label className="block text-sm py-2" htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="w-full outline-none p-4 bg-gray-600/20 border-none text-white rounded-2xl"
            required
          />
        </div>
        <div>
          <label className="block text-sm py-2" htmlFor="phone">Phone</label>
          <input
            type="number"
            id="phone"
            name="phone"
            className="w-full outline-none p-4 bg-gray-600/20 border-none text-white rounded-2xl"
            required
          />
        </div>
        <div>
          <label className="block text-sm py-2" htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full outline-none p-4 bg-gray-600/20 border-none text-white rounded-2xl"
            required
          />
        </div>
        <div>
          <label className="block text-sm py-2" htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            className="w-full outline-none p-4 bg-gray-600/20 border-none text-white rounded-2xl"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full p-3 bg-orange-500 text-white text-sm font-semibold rounded-xl hover:bg-slate-50 focus:bg-slate-300 cursor-pointer"
          style={{ color: 'var(--black-dark-color)' }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;