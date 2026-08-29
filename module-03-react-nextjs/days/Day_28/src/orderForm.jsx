import { useState } from "react";

export default function OrderForm() {
  const [form, setForm] = useState({ name: "", phone: "", area: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const phoneValid = /^09\d{8}$/.test(form.phone);

  return (
    <form className="order-form">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="TeleBirr number" />
      <input name="area" value={form.area} onChange={handleChange} placeholder="Delivery area" />

      {form.phone && !phoneValid && <p className="error-text">Invalid phone number</p>}

      <button disabled={!phoneValid} className={`submit-btn ${phoneValid ? "valid" : ""}`}>
        Place Order
      </button>
    </form>
  );
}