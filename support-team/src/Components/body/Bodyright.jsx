import { ArrowRight } from 'lucide-react'

const inputClass =
  'w-full bg-white rounded-lg px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-neutral-900/20'

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs text-neutral-800">{label}</label>
    {children}
  </div>
)

const Bodyright = () => {
  return (
    <div className="bg-neutral-100 rounded-3xl p-6 md:p-7">
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <Field label="Full Name">
          <input type="text" placeholder="Enter Your Full Name" className={inputClass} />
        </Field>
        <Field label="Email Address">
          <input type="email" placeholder="Enter Your Email Address" className={inputClass} />
        </Field>
        <Field label="Phone Number">
          <input type="tel" placeholder="Enter Your Phone Number" className={inputClass} />
        </Field>
        <Field label="Message">
          <textarea rows={4} placeholder="Write Your Message Here" className={`${inputClass} resize-none`} />
        </Field>

        <button
          type="submit"
          className="mt-2 self-start flex items-center gap-2 bg-neutral-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-neutral-700 transition-colors"
        >
          Send Message <ArrowRight size={15} />
        </button>
      </form>
    </div>
  )
}

export default Bodyright