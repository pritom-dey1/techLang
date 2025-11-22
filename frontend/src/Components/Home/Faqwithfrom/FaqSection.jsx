const FaqSection = () => {
  return (
    <div className="space-y-3 bg-white shadow-lg rounded-xl p-4">
      <h2 className="text-3xl font-semibold text-[#3b25c1] uppercase">Frequently Asked Questions</h2>

      <div className="collapse collapse-plus bg-base-100 border rounded-xl">
        <input type="checkbox" />
        <div className="collapse-title text-lg font-medium">How does Lurnix work?</div>
        <div className="collapse-content">
          <p>Lurnix helps you learn languages through interactive lessons and real-world practice.</p>
        </div>
      </div>

      <div className="collapse collapse-plus bg-base-100 border rounded-xl">
        <input type="checkbox" />
        <div className="collapse-title text-lg font-medium">Is it free to start?</div>
        <div className="collapse-content">
          <p>You can start learning for free and upgrade anytime for advanced features.</p>
        </div>
      </div>

      <div className="collapse collapse-plus bg-base-100 border rounded-xl">
        <input type="checkbox" />
        <div className="collapse-title text-lg font-medium">Can I learn multiple languages?</div>
        <div className="collapse-content">
          <p>Yes, you can learn multiple languages with personalized progress tracking.</p>
        </div>
      </div>

      <div className="collapse collapse-plus bg-base-100 border rounded-xl">
        <input type="checkbox" />
        <div className="collapse-title text-lg font-medium">Does Lurnix have mobile apps?</div>
        <div className="collapse-content">
          <p>Yes! Lurnix is available on both iOS and Android, so you can learn on the go.</p>
        </div>
      </div>

      <div className="collapse collapse-plus bg-base-100 border rounded-xl">
        <input type="checkbox" />
        <div className="collapse-title text-lg font-medium">Can I track my progress?</div>
        <div className="collapse-content">
          <p>Absolutely. Lurnix provides detailed progress tracking for each language you are learning.</p>
        </div>
      </div>
    </div>
  )
}

export default FaqSection
