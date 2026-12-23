/**
 * TalentPulse Stripe Subscriptions & Billing Modal
 * Interactive Stripe credit card checkout flow, sandbox test card autofill, and invoice generator.
 */
function BillingModal({ isOpen, onClose, currentPlan, onSelectPlan, plans }) {
  const [billingCycle, setBillingCycle] = React.useState("monthly");
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = React.useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = React.useState(false);
  const [paymentSuccessData, setPaymentSuccessData] = React.useState(null);

  // Stripe form fields
  const [cardName, setCardName] = React.useState("Victor Doe");
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvc, setCardCvc] = React.useState("");
  const [cardZip, setCardZip] = React.useState("94103");

  if (!isOpen) return null;

  const handleFillTestCard = () => {
    setCardNumber("4242 4242 4242 4242");
    setCardExpiry("12/28");
    setCardCvc("924");
    setCardZip("94103");
  };

  const handleCardNumberChange = (e) => {
    // Format card number with spaces every 4 digits
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 2) {
      setCardExpiry(`${cleaned.slice(0, 2)}/${cleaned.slice(2)}`);
    } else {
      setCardExpiry(cleaned);
    }
  };

  const handleProcessPayment = (e) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvc) {
      alert("Please enter payment details or click 'Fill Stripe Test Card'.");
      return;
    }

    setIsProcessingPayment(true);

    // Simulate realistic Stripe API round-trip & webhook confirmation
    setTimeout(() => {
      setIsProcessingPayment(false);
      const chargeId = `ch_3O${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      const invoiceId = `in_${Math.floor(100000 + Math.random() * 900000)}`;

      setPaymentSuccessData({
        plan: selectedPlanForCheckout,
        chargeId: chargeId,
        invoiceId: invoiceId,
        amount: billingCycle === "monthly" ? selectedPlanForCheckout.priceMonthly : selectedPlanForCheckout.priceAnnually * 12,
        cycle: billingCycle,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      });

      onSelectPlan(selectedPlanForCheckout.id);
    }, 1200);
  };

  const handleCloseAll = () => {
    setSelectedPlanForCheckout(null);
    setPaymentSuccessData(null);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleCloseAll}>
      <div className="modal-card wide" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">TalentPulse Subscription & Stripe Billing</div>
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Current Plan: <strong style={{ color: "var(--primary)" }}>{currentPlan.name}</strong> • Powered by Stripe Billing
            </div>
          </div>
          <button className="modal-close-btn" onClick={handleCloseAll} aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* Payment Success View */}
          {paymentSuccessData ? (
            <div style={{ textAlign: "center", padding: "20px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "999px", backgroundColor: "var(--accent-emerald-subtle)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-emerald)" }}>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>

              <div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800 }}>Payment Confirmed!</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "4px" }}>
                  Your subscription to <strong>{paymentSuccessData.plan.name}</strong> is now fully active.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div style={{ width: "100%", maxWidth: "440px", backgroundColor: "var(--bg-subtle)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "18px", textAlign: "left", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Stripe Charge ID:</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{paymentSuccessData.chargeId}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Invoice Reference:</span>
                  <span style={{ fontFamily: "var(--font-mono)" }}>{paymentSuccessData.invoiceId}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Amount Paid:</span>
                  <span style={{ fontWeight: 700, color: "var(--accent-emerald)" }}>${paymentSuccessData.amount}.00 USD</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Payment Method:</span>
                  <span>Visa ending in 4242</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Billing Date:</span>
                  <span>{paymentSuccessData.date}</span>
                </div>
              </div>

              <button className="btn btn-primary" onClick={handleCloseAll} style={{ minWidth: "180px" }}>
                Return to Dashboard
              </button>
            </div>
          ) : selectedPlanForCheckout ? (
            /* Stripe Checkout View */
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", backgroundColor: "var(--bg-subtle)", borderRadius: "var(--radius-md)" }}>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Upgrading to:</div>
                  <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>{selectedPlanForCheckout.name} Plan</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--primary)" }}>
                    ${billingCycle === "monthly" ? selectedPlanForCheckout.priceMonthly : selectedPlanForCheckout.priceAnnually}/mo
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    Billed {billingCycle === "monthly" ? "monthly" : "annually"}
                  </div>
                </div>
              </div>

              {/* Stripe Payment Form */}
              <form onSubmit={handleProcessPayment} className="stripe-form-container">
                <div className="stripe-badge-header">
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg width="34" height="20" viewBox="0 0 60 25" fill="#6366f1">
                      <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95l.48 2.22c-1.25.66-3 1.05-4.99 1.05-4.22 0-6.84-2.61-6.84-6.89 0-4.04 2.53-6.98 6.45-6.98 4.04 0 5.76 3.14 5.76 6.75 0 .8-.05 1.64-.05 2.3zm-7.98-2.22h4.51c-.08-1.54-.93-2.65-2.22-2.65-1.34 0-2.16 1.09-2.29 2.65zM41.6 8.52h3.81v10.37h-3.81zM41.6 4.77h3.81v2.85h-3.81zM34.78 12.35c0-1.89-1.2-2.73-2.68-2.73-1.42 0-2.58.91-2.95 1.88v6.79h-3.81V5.08h3.81v4.72c.98-1.09 2.34-1.52 3.8-1.52 3.03 0 5.64 2.07 5.64 5.86v7.15H34.8l-.02-8.94zM16.92 12.7c0-2.55 1.54-3.69 3.32-3.69 1.6 0 2.55.93 2.95 1.83V5.08h3.81v13.81H23.2v-1.41c-.91 1.09-2.18 1.65-3.64 1.65-3.08 0-5.74-2.34-5.74-6.43zm9.14.77v-1.12c-.37-.8-1.25-1.52-2.31-1.52-1.78 0-3.03 1.41-3.03 3.48 0 2.05 1.25 3.51 3.03 3.51 1.06 0 1.94-.72 2.31-1.52v-2.85zM6.9 11.23c-2.47-.69-3.26-1.17-3.26-2.15 0-.96.96-1.68 2.5-1.68 1.65 0 3.3.56 4.41 1.25l.8-2.42C10.05 5.56 8.16 5.08 6.14 5.08 2.63 5.08.13 6.97.13 10.06c0 3.35 2.55 4.36 5.34 5.05 2.55.64 3.4 1.28 3.4 2.37 0 1.06-1.04 1.81-2.76 1.81-1.99 0-4.04-.77-5.32-1.7l-.85 2.45c1.46.98 3.72 1.57 6.17 1.57 3.86 0 6.6-1.94 6.6-5.26 0-3.48-2.61-4.44-5.81-5.12z" />
                    </svg>
                    <span style={{ fontWeight: 600 }}>Stripe Secure Checkout</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleFillTestCard}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: "0.72rem", padding: "4px 8px" }}
                  >
                    ⚡ Auto-Fill Test Card (4242)
                  </button>
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Cardholder Name</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                </div>

                <div className="input-group" style={{ marginBottom: 0 }}>
                  <label className="input-label">Card Information</label>
                  <div className="stripe-card-inputs">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="4242 4242 4242 4242"
                      required
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="MM/YY"
                      required
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                    />
                    <input
                      type="text"
                      className="form-input"
                      placeholder="CVC"
                      required
                      maxLength="4"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ""))}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between", marginTop: "8px" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedPlanForCheckout(null)}
                  >
                    Back to Plans
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isProcessingPayment}
                    style={{ minWidth: "160px" }}
                  >
                    {isProcessingPayment ? (
                      <span>Processing Stripe Charge...</span>
                    ) : (
                      <span>
                        Pay ${billingCycle === "monthly" ? selectedPlanForCheckout.priceMonthly : selectedPlanForCheckout.priceAnnually * 12}.00 USD
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Plans Selection Grid */
            <div>
              {/* Monthly / Annual Segmented Toggle */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="billing-cycle-segmented-toggle">
                  <button
                    type="button"
                    className={`billing-segmented-btn ${billingCycle === "monthly" ? "active" : ""}`}
                    onClick={() => setBillingCycle("monthly")}
                  >
                    Monthly Billing
                  </button>
                  <button
                    type="button"
                    className={`billing-segmented-btn ${billingCycle === "annually" ? "active" : ""}`}
                    onClick={() => setBillingCycle("annually")}
                  >
                    <span>Annual Billing</span>
                    <span className="billing-save-badge">Save 20%</span>
                  </button>
                </div>
              </div>

              {/* 3 Tier Plans Grid */}
              <div className="plans-grid">
                {plans.map((p) => {
                  const isCurrent = currentPlan.id === p.id;
                  const price = billingCycle === "monthly" ? p.priceMonthly : p.priceAnnually;

                  return (
                    <div
                      key={p.id}
                      className={`plan-card ${p.featured ? "featured" : ""}`}
                    >
                      {p.badge && <span className="plan-card-badge">{p.badge}</span>}

                      <div>
                        <h4 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{p.name}</h4>
                        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
                          {p.description}
                        </p>
                      </div>

                      <div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                          <span className="plan-price-num">${price}</span>
                          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>/month</span>
                        </div>
                        {billingCycle === "annually" && p.priceAnnually > 0 && (
                          <div style={{ fontSize: "0.72rem", color: "var(--accent-emerald)" }}>
                            Billed annually (${p.priceAnnually * 12}/year)
                          </div>
                        )}
                      </div>

                      <ul className="plan-feature-list">
                        {p.features.map((feat, idx) => (
                          <li key={idx} className="plan-feature-item">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" style={{ flexShrink: 0 }}>
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div>
                        {isCurrent ? (
                          <button className="btn btn-secondary" disabled style={{ width: "100%", opacity: 0.7, cursor: "default" }}>
                            Current Plan
                          </button>
                        ) : p.priceMonthly === 0 ? (
                          <button
                            className="btn btn-secondary"
                            style={{ width: "100%" }}
                            onClick={() => {
                              onSelectPlan(p.id);
                              handleCloseAll();
                            }}
                          >
                            Downgrade to Free
                          </button>
                        ) : (
                          <button
                            className="btn btn-primary"
                            style={{ width: "100%" }}
                            onClick={() => setSelectedPlanForCheckout(p)}
                          >
                            Upgrade with Stripe
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCloseAll}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  window.BillingModal = BillingModal;
}
