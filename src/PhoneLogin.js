import React, { useState } from 'react';
import { auth, RecaptchaVerifier } from './firebase';
import { signInWithPhoneNumber } from 'firebase/auth';

function PhoneLogin() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const setupRecaptcha = () => {
    window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
      'size': 'invisible',
      'callback': () => {
        onSignInSubmit();
      }
    }, auth);
  };

  const onSignInSubmit = (e) => {
    e.preventDefault();
    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;

    signInWithPhoneNumber(auth, phone, appVerifier)
      .then((confirmationResult) => {
        setResult(confirmationResult);
      }).catch((err) => {
        setError(err.message);
      });
  };

  const verifyCode = () => {
    if (result && code) {
      result.confirm(code)
        .then(() => {
          alert('Phone verification successful!');
        }).catch(() => {
          setError('Invalid code');
        });
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Phone Number Login</h2>

      <form onSubmit={onSignInSubmit}>
        <input
          type="text"
          value={phone}
          placeholder="+94XXXXXXXXX"
          onChange={(e) => setPhone(e.target.value)}
        />
        <div id="recaptcha-container"></div>
        <button type="submit">Send OTP</button>
      </form>

      {result && (
        <>
          <input
            type="text"
            value={code}
            placeholder="Enter OTP"
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={verifyCode}>Verify</button>
        </>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default PhoneLogin;