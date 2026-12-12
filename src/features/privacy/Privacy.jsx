const Privacy = () => {
  return (
    <section className="min-h-screen bg-surface px-6 py-16 text-coffee sm:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-botanical">
            Flora Cafe
          </p>

          <h1
            className="text-4xl font-bold text-primary-light sm:text-5xl"
            style={{ fontFamily: "var(--font-flowmery)" }}
          >
            Privacy Policy
          </h1>

          {/* <p className="mt-4 text-sm text-text-muted">
            Last Updated: November 2026
          </p> */}
        </div>

        <div className="space-y-8 rounded-2xl bg-surface-soft p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              1. Introduction
            </h2>
            <p className="leading-7 text-text-muted">
              Welcome to Flora Cafe. We respect your privacy and are committed
              to protecting your personal information when you visit our
              website, create an account, or place an order.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              2. Information We Collect
            </h2>
            <p className="leading-7 text-text-muted">
              We may collect information such as your name, email address, phone
              number, account details, and order information when you use our
              services.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              3. How We Use Your Information
            </h2>
            <p className="leading-7 text-text-muted">
              Your information is used to manage your account, process orders,
              communicate order updates, respond to enquiries, and improve our
              services.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              4. Data Protection
            </h2>
            <p className="leading-7 text-text-muted">
              We take reasonable steps to protect your personal information
              against unauthorized access, misuse, alteration, or disclosure.
              However, no online system can guarantee complete security.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              5. Sharing of Information
            </h2>
            <p className="leading-7 text-text-muted">
              We do not sell your personal information. Information may be
              shared with trusted service providers when necessary to operate
              our services or comply with applicable legal requirements.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              6. Cookies
            </h2>
            <p className="leading-7 text-text-muted">
              Our website may use cookies or similar technologies to support
              essential functionality and improve your browsing experience.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              7. Your Privacy Rights
            </h2>
            <p className="leading-7 text-text-muted">
              You may contact us to request access to, correction of, or
              deletion of your personal information, subject to applicable laws
              and legal obligations.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              8. Contact Us
            </h2>
            <p className="leading-7 text-text-muted">
              If you have any questions about this Privacy Policy, please
              contact us:
            </p>

            <div className="mt-3 space-y-2 text-sm text-text-muted">
              <p>
                <strong>Email:</strong> keya.amrit@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> +91 9382662130
              </p>
              <p>
                <strong>Address:</strong> Balarampur, Rangadih, Purulia, West
                Bengal, India - 723143.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
