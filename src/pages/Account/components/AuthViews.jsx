import { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function maskContact(contact) {
  const val = contact.trim();
  if (!val) return 'm***@example.com';
  if (val.includes('@')) {
    const [local, domain] = val.split('@');
    return `${local.slice(0, 2)}***@${domain}`;
  }
  const digits = val.replace(/\D/g, '');
  if (digits.length >= 4) {
    return `+1 (***) ***-${digits.slice(-4)}`;
  }
  return `${val.slice(0, 2)}***`;
}

export function SignInView({ initialIdentifier, onContinue, onGoToCreate }) {
  const [identifier, setIdentifier] = useState(initialIdentifier || '');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Please enter your email address or mobile number.');
      return;
    }
    setError('');
    onContinue(identifier.trim());
  }

  return (
    <div className="mx-auto w-full max-w-md border border-black/10 bg-white p-8 shadow-sm sm:p-10">
      <div className="text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Client Access
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-[#141414]">
          Welcome Back
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#6B655E]">
          Enter your email address or mobile number to access your PREMIUM LEATHER
          account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="signin-identifier"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
          >
            Email Address or Mobile Number
          </label>
          <input
            id="signin-identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@example.com or +1 (555) 014-8890"
            className="mt-2 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
          />
          {error && <p className="mt-1.5 text-[11px] text-red-700">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-[#141414] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
        >
          Continue
        </button>
      </form>

      <div className="mt-7 border-t border-black/10 pt-6 text-center">
        <p className="text-[11px] text-[#6B655E]">New to PREMIUM LEATHER?</p>
        <button
          type="button"
          onClick={onGoToCreate}
          className="mt-3 w-full border border-black/20 bg-white py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#F7F5F0]"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export function OtpVerificationView({ contact, onVerify, onChangeContact }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(59);
  const [notice, setNotice] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  function handleChange(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setNotice('');
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((char, idx) => {
      next[idx] = char;
    });
    setOtp(next);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  }

  function handleResend() {
    if (secondsLeft > 0) return;
    setSecondsLeft(59);
    setOtp(['', '', '', '', '', '']);
    setNotice('Preview only: A new 6-digit demo code has been prepared.');
    inputRefs.current[0]?.focus();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      setNotice('Please enter all 6 digits to verify (any 6 digits work in preview).');
      return;
    }
    onVerify();
  }

  const formattedTime = `00:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <div className="mx-auto w-full max-w-md border border-black/10 bg-white p-8 shadow-sm sm:p-10">
      <div className="text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Identity Verification
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-[#141414]">
          OTP Verification
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#6B655E]">
          Enter the 6-digit verification code sent to{' '}
          <span className="font-medium text-[#141414]">{maskContact(contact)}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div>
          <span className="block text-center text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]">
            6-Digit Verification Code
          </span>
          <div
            className="mt-3 flex justify-center gap-2 sm:gap-2.5"
            onPaste={handlePaste}
          >
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label={`OTP digit ${idx + 1}`}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="h-12 w-10 border border-black/20 bg-[#F7F5F0] text-center font-sans text-base font-medium text-[#141414] focus:border-[#141414] focus:outline-none sm:h-13 sm:w-12"
              />
            ))}
          </div>
          {notice && (
            <p className="mt-2.5 text-center text-[11px] text-[#8B5A2B]">{notice}</p>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#6B655E]">
          <span>Code expires in</span>
          <span className="font-medium text-[#141414]">{formattedTime}</span>
        </div>

        <button
          type="submit"
          className="w-full bg-[#141414] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
        >
          Verify
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 text-[11px]">
        <button
          type="button"
          onClick={handleResend}
          disabled={secondsLeft > 0}
          className={`uppercase tracking-[0.14em] ${
            secondsLeft > 0
              ? 'cursor-not-allowed text-[#A8A29E]'
              : 'font-medium text-[#141414] underline underline-offset-4'
          }`}
        >
          Resend OTP
        </button>
        <button
          type="button"
          onClick={onChangeContact}
          className="font-medium uppercase tracking-[0.14em] text-[#6B655E] underline underline-offset-4 hover:text-[#141414]"
        >
          Change Email / Phone
        </button>
      </div>
    </div>
  );
}

export function CreateAccountView({ onCreateAccount, onGoToSignIn }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    onCreateAccount({
      fullName: form.fullName.trim() || 'Marcus Vance',
      email: form.email.trim() || 'marcus.vance@example.com',
      phone: form.phone.trim() || '+1 (212) 555-0148',
    });
  }

  return (
    <div className="mx-auto w-full max-w-md border border-black/10 bg-white p-8 shadow-sm sm:p-10">
      <div className="text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C857E]">
          Client Registration
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-[#141414]">
          Create Account
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-[#6B655E]">
          Register to save delivery addresses, view order details, and manage your
          bespoke preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div>
          <label
            htmlFor="reg-name"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
          >
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            placeholder="Marcus Vance"
            className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
          >
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="name@example.com"
            className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="reg-phone"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
          >
            Mobile Number
          </label>
          <input
            id="reg-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+1 (212) 555-0148"
            className="mt-1.5 w-full border border-black/15 bg-[#F7F5F0] px-4 py-3 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              placeholder="Minimum 6 characters"
              className="w-full border border-black/15 bg-[#F7F5F0] py-3 pl-4 pr-10 text-xs text-[#141414] placeholder-[#A8A29E] focus:border-[#141414] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B655E] hover:text-[#141414]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 w-full bg-[#141414] py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#2C2824]"
        >
          Create Account
        </button>
      </form>

      <div className="mt-6 border-t border-black/10 pt-5 text-center text-[11px] text-[#6B655E]">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onGoToSignIn}
          className="font-medium uppercase tracking-[0.14em] text-[#141414] underline underline-offset-4"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
