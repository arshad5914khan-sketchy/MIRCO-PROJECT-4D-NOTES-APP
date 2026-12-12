import { Mail, MapPin, Phone } from 'lucide-react'

const ContactItem = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800">
      <Icon size={15} />
    </div>
    <p className="text-sm font-medium text-neutral-900">{text}</p>
  </div>
)

const Bodyleft = () => {
  return (
    <div className="flex flex-col justify-between gap-12 md:pl-0 md:pb-2">
      <div>
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.05] text-neutral-900">
          Talk to our support team
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-neutral-500">
          Feel free to reach out for help with your order or any questions you
          may have regarding your purchase.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <ContactItem icon={Mail} text="support@avenixstore.com" />
        <ContactItem icon={MapPin} text="123 Tech Avenue, San Francisco, USA" />
        <ContactItem icon={Phone} text="+1 (415) 555-2671" />
      </div>
    </div>
  )
}

export default Bodyleft