import "./PaymentPortal.css";

function PaymentPortal() {
  return (
    <div className="container">

      <div className="card">

      <div className="logo">
        OKS
      </div>


      <h1>OKS TECH ENTERPRISE</h1>

      <div className="subtitle">
        Tech Blogging • Frontend Web Development • Mentorship
      </div>

      <p className="description">
        Welcome to the official payment portal of
        <strong> OKS Tech Enterprise</strong>.
        This portal does not collect or store your personal or payment information.
        All payments are securely processed through
        <strong> Paystack</strong>.
      </p>

      <div className="features">

        <div>✅ Official Secure Payment Portal</div>

        <div>🔒 SSL Encrypted Payment</div>

        <div>💳 Powered by Paystack</div>

        <div>🛡️ No Card Details Stored</div>

        <div>⚡ Fast & Secure Checkout</div>

        <div>✔️ Trusted Payment Gateway</div>

      </div>

      <a
        href="https://paystack.com/pay/oks-Dev"
        target="_self"
        className="pay-btn"
      >
        🔒 Proceed to Secure Payment
      </a>

      <div className="security">

        <strong>🔒 Security Notice</strong>

        <br /><br />

        After clicking the payment button, you will be redirected to Paystack's secure payment page where your transaction will be completed safely.

        <br /><br />

        This website never stores your payment information.

      </div>

      <div className="footer">

        <strong>OKS TECH ENTERPRISE</strong>

        <br /><br />

        Tech Blogging • Frontend Web Development • Mentorship

        <br /><br />

        © 2026 OKS TECH ENTERPRISE

      </div>

    </div>
    </div>
  );
}

export default PaymentPortal;