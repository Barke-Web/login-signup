"use client";

import { useState } from "react";
import Image from "next/image";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import countries from "world-countries";
import Schema from "validate";

// ✅ Define schema for validation
const userSchema = new Schema({
  businessName: {
    type: String,
    required: true,
    min: 3,
    message: "Business name must be at least 3 characters long",
  },
  registrationNumber: {
    type: String,
    required: true,
    min: 5,
    message: "Registration number must be at least 5 characters long",
  },
  businessEmail: {
    type: String,
    required: true,
    match: /\S+@\S+\.\S+/,
    message: "Enter a valid email address",
  },
  kraPin: {
    type: String,
    required: true,
    match: /^[A-Za-z]\d{9}[A-Za-z]$/,
    message: "KRA PIN must be 1 letter, 9 digits, 1 letter (e.g. A123456789B)",
  },
  mobileNumber: {
    type: String,
    required: true,
    match: /^\d{10,}$/,
    message: "Phone number must be at least 10 digits",
  },
  representativeFirstName: {
    type: String,
    required: true,
    min: 2,
    message: "First name must be at least 2 characters",
  },
  representativeLastName: {
    type: String,
    required: true,
    min: 2,
    message: "Last name must be at least 2 characters",
  },
  representativeIdNumber: {
    type: String,
    required: true,
    min: 6,
    message: "ID number must be at least 6 digits",
  },
  representativeEmail: {
    type: String,
    required: true,
    match: /\S+@\S+\.\S+/,
    message: "Enter a valid email address",
  },
  representativeMobileNumber: {
    type: String,
    required: true,
    match: /^\d{10,}$/,
    message: "Phone number must be at least 10 digits",
  },
});

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [selectedCountry, setSelectedCountry] = useState("");
  const [county, setCounty] = useState("");
  const [category, setCategory] = useState("");
  // ✅ Add state to store form values
  const [values, setValues] = useState({
    businessName: "",
    registrationNumber: "",
    businessEmail: "",
    kraPin: "",
    mobileNumber: "",
    representativeFirstName: "",
    representativeLastName: "",
    representativeIdNumber: "",
    representativeEmail: "",
    representativeMobileNumber: "",
  });

  // ✅ Update input change handler
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setValues(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleNext = () => {
    // Validate current step
    const validationErrors = {};
    
    if (step === 1) {
      if (!values.businessName || values.businessName.length < 3) {
        validationErrors.businessName = "Business name must be at least 3 characters long";
      }
      if (!values.registrationNumber || values.registrationNumber.length < 5) {
        validationErrors.registrationNumber = "Registration number must be at least 5 characters long";
      }
      if (!category) {
        validationErrors.category = "Please select a category";
      }
      if (!selectedCountry) {
        validationErrors.country = "Please select a country";
      }
      if (!county) {
        validationErrors.county = "Please select a county";
      }
    } else if (step === 2) {
      if (!values.businessEmail || !/\S+@\S+\.\S+/.test(values.businessEmail)) {
        validationErrors.businessEmail = "Enter a valid email address";
      }
      if (!values.kraPin || !/^[A-Za-z]\d{9}[A-Za-z]$/.test(values.kraPin)) {
        validationErrors.kraPin = "KRA PIN must be 1 letter, 9 digits, 1 letter (e.g. A123456789B)";
      }
      if (!values.mobileNumber || !/^\d{10,}$/.test(values.mobileNumber)) {
        validationErrors.mobileNumber = "Phone number must be at least 10 digits";
      }
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors({});
    setStep(step + 1);
  };

  const handleBack = () => setStep(Math.max(step - 1, 1));

  const handleSubmit = () => {
    // Final validation for step 3
    const validationErrors = {};
    
    if (!values.representativeFirstName || values.representativeFirstName.length < 2) {
      validationErrors.representativeFirstName = "First name must be at least 2 characters";
    }
    if (!values.representativeLastName || values.representativeLastName.length < 2) {
      validationErrors.representativeLastName = "Last name must be at least 2 characters";
    }
    if (!values.representativeIdNumber || values.representativeIdNumber.length < 6) {
      validationErrors.representativeIdNumber = "ID number must be at least 6 digits";
    }
    if (!values.representativeMobileNumber || !/^\d{10,}$/.test(values.representativeMobileNumber)) {
      validationErrors.representativeMobileNumber = "Phone number must be at least 10 digits";
    }
    if (!values.representativeEmail || !/\S+@\S+\.\S+/.test(values.representativeEmail)) {
      validationErrors.representativeEmail = "Enter a valid email address";
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    // Submit the form
    console.log("Form submitted:", values);
    alert("Registration successful!");
  };

  const kenyaCounties = [
    "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa", "Homa Bay",
    "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga", "Kisii",
    "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu", "Machakos", "Makueni", "Mandera", "Marsabit",
    "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi", "Nakuru", "Nandi", "Narok", "Nyamira",
    "Nyandarua", "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
    "Trans Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot",
  ];

  const steps = [
    { id: 1, title: "" },
    { id: 2, title: "" },
    { id: 3, title: "" },
  ];

  const inputField = (label, type = "text", placeholder = "", accept, id) => (
    <div className="flex flex-col w-full">
      <label className="text-base font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>

      {type === "file" ? (
        <input
          id={id}
          type="file"
          accept={accept}
          className="block w-full text-sm text-gray-700 
        border border-gray-300 rounded-md cursor-pointer
        file:mr-3 file:py-1.5 file:px-3
        file:rounded-md file:border-0
        file:text-sm file:font-medium
        file:bg-orange-600 file:text-white
        hover:file:bg-orange-700
        focus:outline-none focus:ring-orange-500 focus:border-orange-500"
          required
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={values[id] || ""}
          onChange={handleInputChange}
          className="appearance-none block w-full rounded-md border border-gray-300 
        px-2.5 py-1.5 text-sm text-gray-700 placeholder-gray-400
        focus:outline-none focus:ring-orange-500 focus:border-orange-500"
          required
        />
      )}

      {errors[id] && (
        <span className="text-xs text-red-500 mt-1">{errors[id]}</span>
      )}
    </div>
  );

  const phoneField = (label, id, placeholder = "Enter phone number") => (
    <div className="flex flex-col w-full">
      <label className="text-base font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          value={values[id] || ""}
          onChange={handleInputChange}
          className="appearance-none rounded-md block w-full px-2.5 py-1.5 
        border border-gray-300 placeholder-gray-400 text-sm
        focus:outline-none focus:ring-orange-500 focus:border-orange-500"
          required
        />
      </div>
      {errors[id] && (
        <span className="text-xs text-red-500 mt-1">{errors[id]}</span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl p-6 space-y-4">
        {/* Logo */}
        <div className="flex justify-center">
          <Image src="/Novel.png" alt="Logo" width={150} height={150} />
        </div>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-lg font-semibold">Membership Registration</h1>
          <p className="text-base text-gray-500">
            Join the Novel Tobacco Products Association
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative flex items-center justify-between mb-6">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -z-10"></div>
          <div
            className="absolute top-1/2 left-0 h-0.5 bg-orange-600 transition-all duration-500 -z-10"
            style={{
              width: `${((step - 1) / (steps.length - 1)) * 100}%`,
            }}
          ></div>

          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center w-1/3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-sm
                transition-all duration-500 
                ${step === s.id
                    ? "bg-orange-600 scale-105"
                    : step > s.id
                      ? "bg-orange-500"
                      : "bg-gray-300"
                  }`}
              >
                {s.id}
              </div>
            </div>
          ))}
        </div>

        {/* Inner Form Container */}
        <div className="border border-gray-200 rounded-lg p-4">
          {/* Section Header */}
          <div>
            <h2 className="text-sm font-semibold text-gray-800">
              {step === 1
                ? "Business Information"
                : step === 2
                  ? "Business Contact"
                  : "Representative Information"}
            </h2>
            <p className="text-base text-gray-600">
              {step === 1
                ? "Enter your business details for membership"
                : step === 2
                  ? "Provide your business contact information"
                  : "Enter details of the authorized representative"}
            </p>
          </div>
          <hr className="my-3 border-gray-200" />

          {/* Step 1 */}
          {step === 1 && (
            <div className="grid grid-cols-2 gap-3 min-h-[220px]">
              {inputField("Business Name", "text", "Enter business name", "", "businessName")}
              {inputField("Registration Number", "text", "Enter registration number", "", "registrationNumber")}
              <div className="flex flex-col w-full">
                <label className="text-base font-medium text-gray-700 mb-1">
                  Member Category <span className="text-red-500">*</span>
                </label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturer">Manufacturer</SelectItem>
                    <SelectItem value="retailer">Retailer</SelectItem>
                  </SelectContent>
                </Select>
                {errors.category && (
                  <span className="text-xs text-red-500 mt-1">{errors.category}</span>
                )}
              </div>
              {inputField("BRS Certificate", "file", "", ".pdf,.jpg,.jpeg,.png", "brsCertificate")}
              
              {/* Country Dropdown */}
              <div className="flex flex-col w-full">
                <label className="text-base font-medium text-gray-700 mb-1">
                  Country <span className="text-red-500">*</span>
                </label>
                <Select onValueChange={(val) => setSelectedCountry(val)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {countries.map((c) => (
                      <SelectItem key={c.cca3} value={c.cca3}>
                        {c.flag} {c.name.common}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.country && (
                  <span className="text-xs text-red-500 mt-1">{errors.country}</span>
                )}
              </div>

              <div className="flex flex-col w-full">
                <label className="text-base font-medium text-gray-700 mb-1">
                  County <span className="text-red-500">*</span>
                </label>
                <Select onValueChange={(val) => setCounty(val)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select County" />
                  </SelectTrigger>
                  <SelectContent>
                    {kenyaCounties.map((county) => (
                      <SelectItem key={county} value={county}>
                        {county}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.county && (
                  <span className="text-xs text-red-500 mt-1">{errors.county}</span>
                )}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="grid grid-cols-2 gap-3 min-h-[220px]">
              {phoneField("Mobile Number", "mobileNumber")}
              {inputField("Business Email", "email", "Enter business email", "", "businessEmail")}
              {inputField("KRA Pin", "text", "e.g. A123456789B", "", "kraPin")}
              {inputField("KRA Pin Certificate", "file", "", ".pdf", "kraCertificate")}
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="grid grid-cols-2 gap-3 min-h-[220px]">
              {inputField("First Name", "text", "Enter first name", "", "representativeFirstName")}
              {inputField("Last Name", "text", "Enter last name", "", "representativeLastName")}
              {inputField("Representative Email", "email", "Enter representative email", "", "representativeEmail")}
              {phoneField("Mobile Number", "representativeMobileNumber", "Enter phone number")}
              {inputField("ID Number", "text", "Enter ID number", "", "representativeIdNumber")}
              {inputField("ID Copy", "file", "", ".pdf", "idCopy")}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="border border-gray-300 text-gray-700 px-5 py-1.5 rounded-md text-sm hover:bg-gray-100"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="border border-orange-600 bg-orange-600 text-white px-6 py-1.5 rounded-md text-sm hover:bg-orange-700"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="border border-orange-600 bg-orange-600 text-white px-6 py-1.5 rounded-md text-sm hover:bg-orange-700"
              >
                Finish
              </button>
            )}
          </div>
        </div>

        {/* Already member */}
        {step === 1 && (
          <p className="text-center text-base text-gray-600 mt-3">
            Already a member?{" "}
            <a
              href="/login"
              className="text-orange-600 hover:text-orange-800 font-medium"
            >
              Sign in
            </a>
          </p>
        )}
      </div>
    </div>
  );
}