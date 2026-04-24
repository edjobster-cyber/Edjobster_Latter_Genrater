import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, Mail, Lock, User, ArrowRight, Building2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Eye, EyeOff } from "lucide-react";
import PhoneInput, { isPossiblePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "../components/landing/landing.css";
import logo from "../assets/edjobster09.png";

const SignIn = () => {
  const [tab, setTab] = useState("signin");
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState("US");
  const [phoneError, setPhoneError] = useState("");
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordRequirements, setPasswordRequirements] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false,
  });

  const isCreatePasswordMode = searchParams.get('iscreatepassword') === 'true';
  const verifyToken = searchParams.get('token');

  useEffect(() => {
    const verifyLead = async () => {
      if (isCreatePasswordMode && verifyToken) {
        setLoading(true);
        try {
          const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
          const response = await fetch(`${baseUrl}/account/lead/verify/?token=${verifyToken}`);
          const result = await response.json();

          if (response.ok && result.data?.valid) {
            const lead = result.data.lead;
            setFullName(lead.fullname || "");
            setSignUpEmail(lead.email || "");
            setPhone(lead.phone || "");
            setCompanyName(lead.company || lead.company_name || "");
            setDesignation(lead.designation || "");
            setTab("signup");
          } else {
            toast.error(result.message || "Invalid or expired token");
          }
        } catch (error) {
          console.error("Error verifying lead:", error);
          toast.error("Failed to verify lead information");
        } finally {
          setLoading(false);
        }
      }
    };

    verifyLead();
  }, [isCreatePasswordMode, verifyToken]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // const response = await api.post("/account/sign-in/", {
      //   username: signInEmail,
      //   password: signInPassword,
      //   role: "C",
      // });
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${baseUrl}/account/sign-in/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: signInEmail,
          password: signInPassword,
          site: 'ai_letter_site'
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || data.message || "Failed to sign in");
      }

      // Store tokens and user data from the response
      const { access, refresh, account, company } = data;

      if (access) {
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
        localStorage.setItem('user', JSON.stringify(account));
        localStorage.setItem('company', JSON.stringify(company));
      }

      toast.success("Welcome back!");
      navigate("/");
    } catch (error: any) {
      const errorMessage = error.response?.data?.msg || error.message || "Failed to sign in";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!forgotPasswordMode) {
      setForgotPasswordMode(true);
      return;
    }

    if (!signInEmail) {
      toast.error("Please enter your email address");
      return { code: 400, msg: "Email is required" };
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signInEmail)) {
      toast.error("Please enter a valid email address");
      return { code: 400, msg: "Invalid email format" };
    }

    try {
      setLoading(true);
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${baseUrl}/account/forgot-password/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: signInEmail,
          role: "C",
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || data.message || "An error occurred");
      }

      // Show success message
      toast.success(data.msg);
      setForgotPasswordMode(false);
      return data;
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
      return { msg: error.message };
    } finally {
      setLoading(false);
    }
  };

  const validatePassword = (pass: string) => {
    const newRequirements = {
      minLength: pass.length >= 8,
      hasUppercase: /[A-Z]/.test(pass),
      hasLowercase: /[a-z]/.test(pass),
      hasNumber: /[0-9]/.test(pass),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(pass),
    };

    setPasswordRequirements(newRequirements);

    const strength = Object.values(newRequirements).filter(Boolean).length;
    setPasswordStrength(strength);

    if (!newRequirements.minLength) {
      return "Password must be at least 8 characters long";
    }
    if (!newRequirements.hasUppercase) {
      return "Password must contain at least one uppercase letter";
    }
    if (!newRequirements.hasLowercase) {
      return "Password must contain at least one lowercase letter";
    }
    if (!newRequirements.hasNumber) {
      return "Password must contain at least one number";
    }
    if (!newRequirements.hasSpecialChar) {
      return "Password must contain at least one special character";
    }
    return "";
  };

  const handleSignUpPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setSignUpPassword(newPassword);
    // setPasswordError(validatePassword(newPassword));
  };

  const handleCreatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signUpPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const validationError = validatePassword(signUpPassword);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setLoading(true);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${baseUrl}/account/lead/create-trial-user/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: verifyToken,
          password: signUpPassword,
          fullname: fullName,
          email: signUpEmail,
          company: companyName,
          designation: designation,
          phone: phone,
          source: "ai_letter_site"
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.msg || "Failed to create password");
      }

      toast.success("Password created successfully! You can now sign in.");
      setTab("signin");
      setSearchParams({ iscreatepassword: 'false' }); // Clear the mode
    } catch (error: any) {
      toast.error(error.message || "Failed to create password");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    // const validationError = validatePassword(signUpPassword);
    // if (validationError) {
    //   setPasswordError(validationError);
    //   toast.error(validationError);
    //   return;
    // }

    setLoading(true);

    try {
      // Call backend sign-up API
      const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${baseUrl}/account/lead/capture/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullname: fullName,
          email: signUpEmail,
          // password: signUpPassword,
          company: companyName,
          designation: designation,
          phone: phone,
          source: "ai_letter_site"
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.msg || "Failed to sign up");
      }

      const { access, refresh, account, company, message, msg, code } = data || {};
      // console.log(response);
      if (access) {
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
        if (account) localStorage.setItem('user', JSON.stringify(account));
        if (company) localStorage.setItem('company', JSON.stringify(company));
        toast.success("Account created! Welcome.");
        navigate("/dashboard");
      } else {
        toast.success(message || msg || "Account created successfully! Please check your email to verify.");
        if (code === 200 || response.ok) {
          setFullName("");
          setSignUpEmail("");
          setSignUpPassword("");
          setCompanyName("");
          setDesignation("");
          setPhone("");
        }

      }
    } catch (error: any) {
      toast.error(error.message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="landing-page min-h-screen bg-background flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary/5 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(var(--primary)/0.08),transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max -w-md"
        >
          <a href="/" className="flex items-center gap-2 text-foreground mb-12">
            <Zap className="h-6 w-6 text-primary" />
            <span className="font-semibold text-xl tracking-tight">AIDocsHR</span>
            <span className="text-xs font-medium">Powered by</span>
            <a href="https://app.edjobster.com" target="_blank" rel="noopener noreferrer">
              <img src={logo} alt="Edjobster" className="h-7 w-auto cursor-pointer hover:opacity-80 transition-opacity" />
            </a>
          </a>
          <h1
            className="text-foreground mb-4"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: "1.2" }}
          >
            AI Docs HR tools that save you hours every week.
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Generate offer letters, policies, reviews, and more — all in seconds. Join thousands of HR professionals already using AIDocsHR.
          </p>
        </motion.div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <a href="/" className="flex lg:hidden items-center gap-2 text-foreground mb-8">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-semibold text-lg tracking-tight">AIDocsHR</span>
          </a>

          {!isCreatePasswordMode ? (
            <Tabs value={tab} onValueChange={setTab} className="w-full">
              <TabsList className="w-full mb-8">
                <TabsTrigger value="signin" className="flex-1">Sign in</TabsTrigger>
                <TabsTrigger value="signup" className="flex-1">Sign up</TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                {forgotPasswordMode ? (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h2 className="text-foreground text-2xl font-semibold tracking-tight">Reset Password</h2>
                      <p className="text-muted-foreground text-sm">Enter your email to receive a password reset link</p>
                    </div>
                    <form onSubmit={handleForgotPassword} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="forgot-email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="forgot-email"
                            type="email"
                            placeholder="you@company.com"
                            className="pl-10"
                            value={signInEmail}
                            onChange={(e) => setSignInEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Reset Link
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </>
                        )}
                      </Button>
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setForgotPasswordMode(false)}
                          className="text-sm text-primary hover:underline font-medium"
                        >
                          ← Back to sign in
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1 mb-6">
                      <h2 className="text-foreground text-2xl font-semibold tracking-tight">Welcome back</h2>
                      <p className="text-muted-foreground text-sm">Enter your credentials to continue</p>
                    </div>
                    <form
                      onSubmit={handleSignIn}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="signin-email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="signin-email"
                            type="email"
                            placeholder="you@company.com"
                            className="pl-10"
                            value={signInEmail}
                            onChange={(e) => setSignInEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="signin-password">Password</Label>
                          <button
                            type="button"
                            onClick={() => setForgotPasswordMode(true)}
                            className="text-xs text-primary hover:underline"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="signin-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="pl-10 pr-10"
                            value={signInPassword}
                            onChange={(e) => setSignInPassword(e.target.value)}
                            required
                          />
                          <button
                            type="button"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            onClick={() => setShowPassword(!showPassword)}
                            tabIndex={-1}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Signing in...
                          </>
                        ) : (
                          <>
                            Sign in
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                    <p className="text-center text-sm text-muted-foreground mt-6">
                      Don't have an account?{" "}
                      <button onClick={() => setTab("signup")} className="text-primary hover:underline font-medium">
                        Sign up for free
                      </button>
                    </p>
                  </>
                )}
              </TabsContent>

              <TabsContent value="signup">
                <div className="space-y-1 mb-6">
                  <h2 className="text-foreground text-2xl font-semibold tracking-tight">Create your account</h2>
                  <p className="text-muted-foreground text-sm">Start using AIDocsHR for free</p>
                </div>
                <form
                  onSubmit={handleSignUp}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email Address <span className="text-red-500">*</span></Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="you@company.com"
                        className="pl-10"
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-fullname">Full Name <span className="text-red-500">*</span></Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-fullname"
                        type="text"
                        placeholder="Jane Smith"
                        className="pl-10"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-company">Company Name <span className="text-red-500">*</span></Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-company"
                        type="text"
                        placeholder="Company Inc."
                        className="pl-10"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-designation">Designation <span className="text-red-500">*</span></Label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-designation"
                        type="text"
                        placeholder="HR Manager"
                        className="pl-10"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-phone">Phone <span className="text-red-500">*</span></Label>
                    <PhoneInput
                      id="signup-phone"
                      international
                      defaultCountry="IN"
                      country={phoneCountry}
                      onCountryChange={setPhoneCountry}
                      placeholder="Enter phone number"
                      value={phone}
                      onChange={(value) => {
                        setPhone(value || "");
                        if (value && value.length > 7 && !isPossiblePhoneNumber(value)) {
                          setPhoneError("Invalid phone number");
                        } else {
                          setPhoneError("");
                        }
                      }}
                      maxLength={15}
                      className="flex items-center w-full [&>input]:h-10 [&>input]:w-full [&>input]:rounded-md [&>input]:border [&>input]:border-input [&>input]:bg-background [&>input]:px-3 [&>input]:py-2 [&>input]:text-sm [&>input]:ring-offset-background [&>input]:placeholder:text-muted-foreground [&>input]:focus-visible:outline-none [&>input]:focus-visible:ring-2 [&>input]:focus-visible:ring-ring [&>input]:focus-visible:ring-offset-2 [&>.PhoneInputCountry]:mr-2"
                      required
                    />
                    {phoneError && <p className="text-xs text-red-500">{phoneError}</p>}
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create account
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
                <p className="text-xs text-muted-foreground text-center mt-4">
                  By signing up, you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">Terms</a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
                </p>
                <p className="text-center text-sm text-muted-foreground mt-6">
                  Already have an account?{" "}
                  <button onClick={() => setTab("signin")} className="text-primary hover:underline font-medium">
                    Sign in
                  </button>
                </p>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-foreground text-2xl font-semibold tracking-tight">Set your password</h2>
                <p className="text-muted-foreground text-sm">Please provide a password for your account</p>
              </div>
              <form onSubmit={handleCreatePassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="create-fullname">Full Name</Label>
                  <Input id="create-fullname" value={fullName} readOnly className="bg-muted/50 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="create-email">Email Address</Label>
                  <Input id="create-email" value={signUpEmail} readOnly className="bg-muted/50 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="create-company">Company</Label>
                  <Input id="create-company" value={companyName} readOnly className="bg-muted/50 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="create-password">New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="create-password"
                      type={showSignUpPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                    >
                      {showSignUpPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirm-password"
                      type={showSignUpPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Setting password...
                    </>
                  ) : (
                    <>
                      Set Password & Continue
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </>
                  )}
                </Button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => navigate("/signin")}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    ← Back to sign in
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SignIn;
