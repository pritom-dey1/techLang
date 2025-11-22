import ContactForm from "./Faqwithfrom/ContactForm"
import FaqSection from "./Faqwithfrom/FaqSection"

const FaqWithForm = () => {
  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto  flex flex-col items-center justify-center px-3  lg:flex-row gap-10">
        <div className="flex-1">
        <FaqSection />
      </div>
      <div className="flex-1">
        <ContactForm />
      </div>
      </div>
    </div>
  )
}

export default FaqWithForm
