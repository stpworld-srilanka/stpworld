// src/pages/phoneAuth.js
import React, { useState, useEffect } from "react";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";

export default function PhoneAuth() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "recaptcha", { size: "invisible" }, auth
    );
  }, []);

  const sendOtp = async () => {
    const appVerifier = window.recaptchaVerifier;
    try {
      const conf = await signInWithPhoneNumber(auth, phone, appVerifier);
      setConfirmation(conf);
      alert("OTP sent");
    } catch (err) {
      console.error(err);
      alert("Error sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      await confirmation.confirm(otp);
      alert("Verified!");
    } catch {
      alert("Bad code");
    }
  };

  return (
    <div>
      <div id="recaptcha" />
      {!confirmation ? (
        <>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1234567890" />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      ) : (
        <>
          <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" />
          <button onClick={verifyOtp}>Verify</button>
        </>
      )}
    </div>
  );
}