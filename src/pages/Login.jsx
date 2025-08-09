import React, { useState } from "react";
import { signInWithEmailAndPassword, PhoneAuthProvider, multiFactor, RecaptchaVerifier } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [resolver, setResolver] = useState(null);

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Success ✅");
    } catch (error) {
      if (error.code === "auth/multi-factor-auth-required") {
        const mfaResolver = error.resolver;
        setResolver(mfaResolver);

        const phoneInfoOptions = {
          multiFactorHint: mfaResolver.hints[0],
          session: mfaResolver.session,
        };

        // setup invisible recaptcha
        window.recaptchaVerifier = new RecaptchaVerifier("recaptcha-container", {
          size: "invisible",
        }, auth);

        const phoneAuthProvider = new PhoneAuthProvider(auth);
        const verificationId = await phoneAuthProvider.verifyPhoneNumber(
          phoneInfoOptions,
          window.recaptchaVerifier
        );

        window.verificationId = verificationId;
        alert("SMS code sent to your phone 📲");
      } else {
        alert("Login Failed ❌: " + error.message);
      }
    }
  };

  const handleVerifyCode = async () => {
    try {
      const cred = PhoneAuthProvider.credential(window.verificationId, mfaCode);
      const multiFactorAssertion = multiFactor.credential(cred);
      await resolver.resolveSignIn(multiFactorAssertion);
      alert("MFA Success ✅");
    } catch (error) {
      alert("MFA Failed ❌: " + error.message);
    }
  };

  return (
    <div className="p-4">
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>

      {resolver && (
        <>
          <input placeholder="Enter SMS Code" onChange={(e) => setMfaCode(e.target.value)} />
          <button onClick={handleVerifyCode}>Verify Code</button>
        </>
      )}

      <div id="recaptcha-container"></div>
    </div>
  );
}

export default Login;