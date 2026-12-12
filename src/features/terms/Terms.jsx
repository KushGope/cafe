const Terms = () => {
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
            Terms & Conditions
          </h1>

          {/* <p className="mt-4 text-sm text-text-muted">
            Last Updated: November 2026
          </p> */}
        </div>

        <div className="space-y-8 rounded-2xl bg-surface-soft p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              1. Acceptance of Terms
            </h2>
            <p className="leading-7 text-text-muted">
              By accessing or using the Flora Cafe website, you agree to these
              Terms & Conditions. If you do not agree, please discontinue using
              our website.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              2. User Accounts
            </h2>
            <p className="leading-7 text-text-muted">
              Customers are responsible for providing accurate information
              during registration and keeping their login credentials secure.
              Any activity performed through their account should be reported if
              unauthorized access is suspected.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              3. Menu and Pricing
            </h2>
            <p className="leading-7 text-text-muted">
              Menu items, descriptions, prices, and availability may change
              without prior notice. We make reasonable efforts to display
              accurate information on our website.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              4. Orders
            </h2>
            <p className="leading-7 text-text-muted">
              All orders are subject to item availability and confirmation by
              Flora Cafe. We reserve the right to refuse or cancel an order when
              necessary, including cases of incorrect pricing or unavailable
              products.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              5. Payments
            </h2>
            <p className="leading-7 text-text-muted">
              Customers agree to provide accurate payment or transaction
              information when applicable. Orders will be processed according to
              the payment method and confirmation process offered by Flora Cafe.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              6. Cancellation and Refunds
            </h2>
            <p className="leading-7 text-text-muted">
              Order cancellation and refund requests are handled according to
              our Refund & Cancellation Policy. Customers should contact us as
              soon as possible regarding any order-related issue.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              7. Website Usage
            </h2>
            <p className="leading-7 text-text-muted">
              Users must not misuse the website, attempt unauthorized access,
              disrupt its functionality, or engage in activities that violate
              applicable laws.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              8. Limitation of Liability
            </h2>
            <p className="leading-7 text-text-muted">
              Flora Cafe will take reasonable steps to maintain website
              availability and service quality. We are not responsible for
              temporary interruptions or circumstances beyond our reasonable
              control, subject to applicable law.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              9. Changes to Terms
            </h2>
            <p className="leading-7 text-text-muted">
              We may update these Terms & Conditions from time to time. Updated
              terms will be published on this page, along with the revised date.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-primary-light">
              10. Contact Us
            </h2>
            <p className="leading-7 text-text-muted">
              For questions or concerns regarding these terms, please contact
              Flora Cafe.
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

export default Terms;
