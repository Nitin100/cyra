  "use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useState , useEffect} from "react";
import { ToastMessage, showToast } from "@/components/ToastMessage";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
interface RequestAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestAccessModal({
  isOpen,
  onClose,
}: RequestAccessModalProps) {
  const [fullName, setFullName] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<{
    fullName?: string;
    cityCountry?: string;
    phone?: string;
    email?: string;
  }>({});

    useEffect(() => {
    if (!isOpen) {
      setFullName("");
      setCityCountry("");
      setPhone("");
      setEmail("");
      setErrors({});
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: typeof errors = {};
    if (!fullName.trim()) newErrors.fullName = "Please enter full name.";
    if (!cityCountry.trim()) newErrors.cityCountry = "Please enter location.";
    if (!phone.trim()) newErrors.phone = "Please enter phone number.";
    if (!email.trim()) {
      newErrors.email = "Please enter email address.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const bookingData = {
      fullName,
      companyName: "N/A",
      country_code:phone.split('-')[0],
      phoneNumber:phone.split('-')[1],
      subject: "N/A",
      email,
      enquiryMsg: "N/A",
      field1: cityCountry,
      field2: "N/A",
      field3: "N/A",
      terms: true,
      project_name: "CYRA",
      template_code: "escrowpay_black",
      website_type: "CYRA | Black",
      lead_type: "escrowpayblack",
    };

    try {
      const response = await fetch("/api/sendEnquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingData }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMessage = errorData?.error || "Failed to submit";
        throw new Error(errorMessage);
      }

      showToast("Enquiry submitted successfully!", "success");
      setFullName("");
      setCityCountry("");
      setPhone("");
      setEmail("");
      onClose();
    } catch (err: any) {
      console.error("Error submitting enquiry:", err);
      showToast(`Submission failed: ${err.message || err}`, "error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-lg p-6 rounded-3xl shadow-[0_8px_32px_rgba(255,215,0,0.2)] bg-black/40 border border-yellow-400/30 backdrop-blur-xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-yellow-400 transition"
            >
              <X size={24} />
            </button>

            {/* Heading */}
            <h3 className="text-sm md:text-lg goldenColor mb-8 text-center tracking-wide">
            GET IN TOUCH
            </h3>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <input
                  placeholder="Name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 transition"
                />
                {errors.fullName && (
                  <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <input
                  placeholder="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 transition"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
              <PhoneInput
                country={"in"}
                value={phone}
                onChange={(phone: string, country: any) => {
                  const reducedPhone = phone.replace(country.dialCode, "");
                  if (reducedPhone.trim() !== "") {
                    setPhone(country.dialCode + "-" + reducedPhone);
                  } else {
                    setPhone("");
                  }
                  setErrors({ ...errors, phone: "" });
                }}
                inputProps={{
                  name: "phoneNumber",
                }}
                containerClass="!w-full"
                inputClass="!w-full !py-3 !rounded-xl !bg-white/5 !border !border-white/10 !text-white 
                            !placeholder-gray-400 !focus:outline-none !focus:ring-1 !focus:ring-yellow-300 
                            !focus:border-yellow-400 !transition"
                buttonClass="!bg-transparent !border-0 !rounded-l-xl"
              />

                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <input
                  placeholder="Location"
                  type="text"
                  value={cityCountry}
                  onChange={(e) => setCityCountry(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 transition"
                />
                {errors.cityCountry && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.cityCountry}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full mt-6 px-2 py-3 rounded-full goldenColor tracking-wide shadow-[0_0_10px_rgba(255,215,0,0.5)] hover:scale-105 hover:shadow-[0_0_15px_rgba(255,215,0,0.7)] transition-transform duration-300"
              >
                SUBMIT
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
