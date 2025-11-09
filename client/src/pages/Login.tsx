import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Building2, Eye, EyeOff, Sparkles } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

export default function Login() {
  const [, setLocation] = useLocation();
  const { login, currentUser, isLoading } = useAuth();
  const { toast } = useToast();
  
  const [isSignup, setIsSignup] = useState(false);
  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  const [signupCompany, setSignupCompany] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser && !isLoading) {
      setLocation('/dashboard');
    }
  }, [currentUser, isLoading, setLocation]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(loginEmail, loginPassword);
      toast({
        title: 'Success',
        description: 'Login successful! Welcome to WorkZen.',
      });
      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Login Failed',
        description: error.message || 'Invalid email or password',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupPassword !== signupConfirmPassword) {
      toast({
        title: 'Error',
        description: 'Passwords do not match',
        variant: 'destructive',
      });
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(signupPhone)) {
      toast({
        title: 'Error',
        description: 'Invalid phone number format',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Info',
      description: 'Signup is for demo purposes. Please use quick login to test the application.',
    });
  };

  const quickLogin = async (role: string) => {
    const credentials: Record<string, { email: string; password: string }> = {
      admin: { email: 'admin@workzen.com', password: 'admin123' },
      hr: { email: 'hr@workzen.com', password: 'hr123' },
      payroll: { email: 'payroll@workzen.com', password: 'payroll123' },
      employee: { email: 'john@workzen.com', password: 'employee123' },
    };
    const cred = credentials[role];
    
    setLoading(true);
    try {
      await login(cred.email, cred.password);
      toast({
        title: 'Success',
        description: `Logged in as ${role}!`,
      });
      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Login Failed',
        description: error.message || 'Invalid credentials',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#714b67] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#714b67]/5 via-white to-[#714b67]/10 pointer-events-none" />
      
      {/* Quick Login - Top Right */}
      <div className="absolute top-6 right-6 z-50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              className="border-[#714b67]/30 hover:border-[#714b67]/50 hover:bg-[#714b67]/5 transition-all duration-300 shadow-md"
              data-testid="button-quick-login-dropdown"
            >
              <Sparkles className="w-4 h-4 mr-2 text-[#714b67]" />
              Quick Login
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Test Accounts</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => quickLogin('admin')} className="cursor-pointer" data-testid="quick-login-admin">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Admin</span>
                <span className="text-xs text-muted-foreground">admin@workzen.com</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => quickLogin('hr')} className="cursor-pointer" data-testid="quick-login-hr">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">HR Officer</span>
                <span className="text-xs text-muted-foreground">hr@workzen.com</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => quickLogin('payroll')} className="cursor-pointer" data-testid="quick-login-payroll">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Payroll Officer</span>
                <span className="text-xs text-muted-foreground">payroll@workzen.com</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => quickLogin('employee')} className="cursor-pointer" data-testid="quick-login-employee">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">Employee</span>
                <span className="text-xs text-muted-foreground">john@workzen.com</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Main Container */}
      <div className="relative flex w-[90%] max-w-[900px] h-[600px] rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Signup Form Container - Left Side */}
        <div className="w-1/2 h-full flex items-center justify-center bg-white">
          <form onSubmit={handleSignup} className="w-[85%] px-4 space-y-3">
            <h2 className="text-center mb-4 text-2xl font-bold text-[#714b67]">Create Admin Account</h2>

            <input
              type="text"
              value={signupCompany}
              onChange={(e) => setSignupCompany(e.target.value)}
              className="rounded-md bg-gray-100 py-2.5 px-4 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
              placeholder="Company Name"
              required
              data-testid="input-company"
            />

            <input
              type="text"
              value={signupName}
              onChange={(e) => setSignupName(e.target.value)}
              className="rounded-md bg-gray-100 py-2.5 px-4 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
              placeholder="Full Name"
              required
              data-testid="input-name"
            />

            <input
              type="email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              className="rounded-md bg-gray-100 py-2.5 px-4 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
              placeholder="Email Address"
              required
              data-testid="input-signup-email"
            />

            <input
              type="tel"
              value={signupPhone}
              onChange={(e) => setSignupPhone(e.target.value)}
              className="rounded-md bg-gray-100 py-2.5 px-4 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
              placeholder="Phone Number"
              required
              data-testid="input-phone"
            />

            <div className="relative">
              <input
                type={showSignupPassword ? "text" : "password"}
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                className="rounded-md bg-gray-100 py-2.5 px-4 pr-12 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
                placeholder="Password"
                required
                data-testid="input-signup-password"
              />
              <button
                type="button"
                onClick={() => setShowSignupPassword(!showSignupPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                data-testid="button-toggle-signup-password"
              >
                {showSignupPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={signupConfirmPassword}
                onChange={(e) => setSignupConfirmPassword(e.target.value)}
                className="rounded-md bg-gray-100 py-2.5 px-4 pr-12 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
                placeholder="Confirm Password"
                required
                data-testid="input-confirm-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                data-testid="button-toggle-confirm-password"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button
              type="submit"
              className="mt-4 w-full py-6 bg-[#714b67] hover:bg-[#5f3f56] text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
              data-testid="button-signup"
            >
              SignUp
            </Button>
          </form>
        </div>

        {/* Login Form Container - Right Side */}
        <div className="w-1/2 h-full flex items-center justify-center bg-white">
          <form onSubmit={handleLogin} className="w-[85%] px-4 space-y-4">
            <h2 className="text-center mb-6 text-3xl font-bold text-[#714b67]">Sign In</h2>

            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="rounded-md bg-gray-100 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
              placeholder="Email Address"
              required
              data-testid="input-email"
            />

            <div className="relative">
              <input
                type={showLoginPassword ? "text" : "password"}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="rounded-md bg-gray-100 py-3 px-4 pr-12 w-full focus:outline-none focus:ring-2 focus:ring-[#714b67]/50"
                placeholder="Password"
                required
                data-testid="input-password"
              />
              <button
                type="button"
                onClick={() => setShowLoginPassword(!showLoginPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                data-testid="button-toggle-password"
              >
                {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            <div className="text-right">
              <button
                type="button"
                onClick={() => setLocation('/forgot-password')}
                className="text-sm text-[#714b67] hover:underline"
                data-testid="link-forgot-password"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-4 w-full py-6 bg-[#714b67] hover:bg-[#5f3f56] text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
              data-testid="button-login"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                'Login'
              )}
            </Button>
          </form>
        </div>

        {/* Purple Overlay Panel - Slides over the forms */}
        <div
          className={`absolute top-0 w-1/2 h-full flex justify-center items-center bg-gradient-to-br from-[#714b67] to-[#5f3f56] transition-all duration-1000 ease-in-out z-10 ${
            isSignup ? 'left-1/2' : 'left-0'
          }`}
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          
          {/* Content when on Signup (panel slides to left) */}
          <div
            className={`absolute flex flex-col justify-center items-center text-center text-white px-12 z-10 transition-all duration-700 ease-in-out ${
              isSignup
                ? 'opacity-100 translate-x-0 pointer-events-auto'
                : 'opacity-0 translate-x-10 pointer-events-none'
            }`}
          >
            <h1 className="font-extrabold text-4xl mb-4 tracking-tight">HELLO, FRIEND!</h1>
            <p className="text-lg mb-6 leading-relaxed opacity-90">
              Enter your personal details and start your journey with us
            </p>
            <p className="text-sm mb-4 opacity-80">Already have an account?</p>
            <Button
              onClick={() => setIsSignup(false)}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#714b67] transition-all duration-300 px-8"
              data-testid="button-switch-to-login"
            >
              LOGIN
            </Button>
          </div>

          {/* Content when on Login (panel slides to right) */}
          <div
            className={`absolute flex flex-col justify-center items-center text-center text-white px-12 z-10 transition-all duration-700 ease-in-out ${
              !isSignup
                ? 'opacity-100 translate-x-0 pointer-events-auto'
                : 'opacity-0 -translate-x-10 pointer-events-none'
            }`}
          >
            <div className="mb-6">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto shadow-xl">
                <Building2 className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
            </div>
            <h1 className="font-extrabold text-4xl mb-4 tracking-tight">WELCOME BACK!</h1>
            <p className="text-lg mb-6 leading-relaxed opacity-90">
              To stay connected, please login with your personal info
            </p>
            <p className="text-sm mb-4 opacity-80">Don't have an account?</p>
            <Button
              onClick={() => setIsSignup(true)}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#714b67] transition-all duration-300 px-8"
              data-testid="button-switch-to-signup"
            >
              SIGNUP
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-xs text-gray-400">© 2025 WorkZen HRMS. All rights reserved.</p>
      </div>
    </div>
  );
}
