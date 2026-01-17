import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BiLogoGoogle, BiLogoFacebook } from 'react-icons/bi';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import FormInput from '../components/FormInput';
import Checkbox from '../components/Checkbox';
import SocialLoginButton from '../components/SocialLoginButton';
import Button from '../components/Button';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({}); // Clear previous errors

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      // Navigate to chat on success
      navigate('/chat');
    } catch (error) {
      console.error("Login error:", error);
      let errorMessage = 'Login failed. Please try again.';
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        errorMessage = 'Invalid email or password.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many failed attempts. Please try again later.';
      }
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (providerName) => {
    setSocialLoading({ ...socialLoading, [providerName]: true });

    try {
      let provider;
      if (providerName === 'google') {
        provider = new GoogleAuthProvider();
      } else if (providerName === 'facebook') {
        provider = new FacebookAuthProvider();
      } else {
        return;
      }

      await signInWithPopup(auth, provider);
      navigate('/chat');
    } catch (error) {
      console.error(`${providerName} login failed:`, error);
      // Optional: set global error for social login failure
      setErrors({ submit: `Failed to sign in with ${providerName}.` });
    } finally {
      setSocialLoading({ ...socialLoading, [providerName]: false });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="px-6 py-4 bg-transparent">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-heading text-2xl font-bold text-sage hover:text-sage-dark transition-colors">
            ALPIX
          </Link>
          <p className="font-body text-sm text-gray-600">
            New to ALPIX?{' '}
            <Link to="/signup" className="text-sage font-medium hover:text-sage-dark transition-colors">
              Create account
            </Link>
          </p>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-medium p-8 border border-gray-100">
            {/* Heading */}
            <div className="text-center mb-8">
              <h1 className="font-heading text-3xl font-bold text-black mb-2">
                Welcome Back
              </h1>
              <p className="font-body text-gray-600">
                Sign in to continue your calm journey with ALPIX
              </p>
            </div>

            {/* Error Banner */}
            {errors.submit && (
              <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 rounded">
                <p className="text-red-700 text-sm font-body">{errors.submit}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="mb-6">
              {/* Email */}
              <FormInput
                label="Email Address"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                required
                autoComplete="email"
              />

              {/* Password */}
              <FormInput
                label="Password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                error={errors.password}
                required
                autoComplete="current-password"
              />

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between mb-6">
                <Checkbox
                  id="rememberMe"
                  label="Remember me"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  name="rememberMe"
                />
                <Link
                  to="/forgot-password"
                  className="font-body text-sm text-sage hover:text-sage-dark transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500 font-body">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <SocialLoginButton
                icon={BiLogoGoogle}
                label="Google"
                onClick={() => handleSocialLogin('google')}
                loading={socialLoading.google}
              />
              <SocialLoginButton
                icon={BiLogoFacebook}
                label="Facebook"
                onClick={() => handleSocialLogin('facebook')}
                loading={socialLoading.facebook}
              />
            </div>

            {/* Sign Up Link */}
            <p className="text-center font-body text-sm text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-sage font-medium hover:text-sage-dark transition-colors"
              >
                Sign up here
              </Link>
            </p>
          </div>

          {/* Footer Note */}
          <p className="text-center font-body text-xs text-gray-500 mt-8">
            By signing in, you agree to our{' '}
            <Link to="/terms" className="text-sage hover:text-sage-dark">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-sage hover:text-sage-dark">
              Privacy Policy
            </Link>
          </p>
        </div>
      </main>

      {/* Footer Accent */}
      <div className="bg-mint/20 px-6 py-4 text-center">
        <p className="font-body text-sm text-gray-600">
          Need help?{' '}
          <Link to="/contact" className="text-sage font-medium hover:text-sage-dark">
            Contact support
          </Link>
        </p>
      </div>
    </div>
  );
}
