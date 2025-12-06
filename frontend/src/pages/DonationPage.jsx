import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import toast from "react-hot-toast";

const DonationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const temple = location.state?.temple; // Assuming temple object is passed via route state
  const searchParams = new URLSearchParams(location.search);
  const prefilledAmount = searchParams.get("price");

  const [formData, setFormData] = useState({
    amount: prefilledAmount || "",
    donorName: "",
    email: "",
    phone: "",
  });
  const [phoneError, setPhoneError] = useState("");

  const validatePhone = (phone) => {
    // Remove any non-numeric characters
    const cleanedPhone = phone.replace(/\D/g, "");

    // Check if it's exactly 10 digits
    if (cleanedPhone.length === 0) {
      return "Phone number is required";
    }
    if (cleanedPhone.length !== 10) {
      return "Please enter a 10-digit mobile number";
    }
    // Check if it starts with valid Indian mobile number prefix (6-9)
    if (!/^[6-9]/.test(cleanedPhone)) {
      return "Please enter a valid Indian mobile number";
    }
    return "";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Special handling for phone field
    if (name === "phone") {
      // Only allow digits, max 10
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, phone: numericValue });

      // Validate and set error
      const error = validatePhone(numericValue);
      setPhoneError(error);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!temple) {
      toast.error("Temple information is missing.");
      return;
    }

    // Validate phone before submission
    const phoneValidationError = validatePhone(formData.phone);
    if (phoneValidationError) {
      setPhoneError(phoneValidationError);
      toast.error(phoneValidationError);
      return;
    }

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      toast.error(
        "Could not load payment gateway. Please check your connection."
      );
      return;
    }

    try {
      // 1. Create Order on Backend (supports guest donors)
      const { data: orderData } = await api.post(
        "/payments/create-donation-order",
        {
          ...formData,
          temple: temple._id,
        }
      );

      // 2. Configure and Open Razorpay Checkout
      const options = {
        key: orderData.razorpayKey,
        amount: orderData.amount,
        currency: "INR",
        name: "Temple Donation",
        description: `Donation to ${temple.name}`,
        order_id: orderData.orderId,
        method: {
          upi: true, // Enables Google Pay/PhonePe/other UPI
          card: true,
          netbanking: true,
          wallet: true,
        },
        handler: async function (response) {
          // 3. Verify Payment on Backend
          try {
            const verificationResponse = await api.post(
              "/payments/verify-signature",
              {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                donationId: orderData.donationId,
              }
            );

            if (verificationResponse.data.success) {
              toast.success("Payment Successful!");
              navigate("/payment-success"); // Redirect to a success page
            } else {
              toast.error("Payment verification failed.");
            }
          } catch (verifyError) {
            toast.error("Failed to verify payment.");
          }
        },
        prefill: {
          name: formData.donorName,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: "#3399cc",
        },
        modal: {
          ondismiss: () => toast.error("Payment cancelled"),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create donation order."
      );
    }
  };

  // Render a form with inputs for amount, donorName, email, phone and a submit button
  // that calls handleDonate. This is omitted for brevity.
  return (
    <div>
      <h1>Donate to {temple?.name || "Temple"}</h1>
      <form onSubmit={handleDonate}>
        {/* Form inputs for amount, donorName, email, phone */}
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleInputChange}
          required
          min="1"
          max="1000000"
          step="1"
        />
        <input
          type="text"
          name="donorName"
          placeholder="Full Name"
          value={formData.donorName}
          onChange={handleInputChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
        <div>
          <input
            type="tel"
            name="phone"
            placeholder="10-digit Mobile Number (e.g., 9876543210)"
            value={formData.phone}
            onChange={handleInputChange}
            required
            maxLength="10"
            pattern="[6-9][0-9]{9}"
            style={{ borderColor: phoneError ? "red" : "" }}
          />
          {phoneError && (
            <p
              style={{
                color: "red",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
              }}
            >
              ⚠️ {phoneError}
            </p>
          )}
          {!phoneError &&
            formData.phone.length > 0 &&
            formData.phone.length < 10 && (
              <p
                style={{
                  color: "orange",
                  fontSize: "0.875rem",
                  marginTop: "0.5rem",
                }}
              >
                {10 - formData.phone.length} more digits needed
              </p>
            )}
        </div>
        <button type="submit" className="btn-primary">
          Donate Now
        </button>
      </form>
    </div>
  );
};

export default DonationPage;
