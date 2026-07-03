import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Mail, Lock, User, CheckCircle, ArrowRight, Eye, EyeOff, 
  Github, Chrome, ShieldCheck, Sparkles, Zap, Phone
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { Separator } from '@/components/ui/separator';

const signInSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

const signUpSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is too short" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(10, { message: "Valid phone number required" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" }),
  confirmPassword: z.string().min(1, { message: "Please confirm your password" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignInValues = z.infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

const Auth = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user, signIn, signUp, signInWithGoogle } = useAuth();

  // Redirect if already logged in
  if (user) {
    return <Navigate to="/" replace />;
  }

  const {
    register: registerSignIn,
    handleSubmit: handleSubmitSignIn,
    formState: { errors: errorsSignIn },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
  });

  const {
    register: registerSignUp,
    handleSubmit: handleSubmitSignUp,
    formState: { errors: errorsSignUp },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSignIn = async (data: SignInValues) => {
    setIsLoading(true);
    await signIn(data.email, data.password);
    setIsLoading(false);
  };

  const onSignUp = async (data: SignUpValues) => {
    setIsLoading(true);
    await signUp(data.email, data.password, data.fullName, data.phone);
    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    await signInWithGoogle();
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#030014] relative overflow-hidden transition-colors duration-500 selection:bg-violet-500/30">
      {/* ── VIP Background Aesthetics ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] bg-fuchsia-600/5 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl px-6 relative z-10 py-12"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-violet-600/20 to-indigo-800/20 border border-violet-500/20 shadow-[0_0_40px_rgba(139,92,246,0.2)] mb-8 group relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-violet-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Zap className="w-12 h-12 text-violet-400 group-hover:scale-110 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)] transition-transform duration-500" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-black tracking-tighter mb-4 text-slate-900 dark:text-white uppercase italic"
          >
            {isSignIn ? 'Welcome ' : 'Join '} 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
              {isSignIn ? 'Back.' : 'Us.'}
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-500 dark:text-slate-500 dark:text-violet-200/50 font-bold uppercase tracking-[0.2em] text-xs"
          >
            {isSignIn ? 'Authenticate to access elite features' : 'Unlock the ultimate building experience'}
          </motion.p>
        </div>

        <div className="relative rounded-[2.5rem] p-[1px] bg-gradient-to-b from-white/40 dark:from-white/10 to-transparent shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-slate-200/50 dark:border-transparent">
          <div className="absolute inset-0 bg-white/60 dark:bg-black/40 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none z-0" />
          
          <div className="relative z-10 overflow-hidden rounded-[2.5rem]">
            {/* ── Tabs Toggle ── */}
            <div className="flex p-3 gap-2 bg-slate-100/50 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/[0.05]">
              <button
                type="button"
                onClick={() => { setIsSignIn(true); setShowPassword(false); }}
                className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all duration-500 relative overflow-hidden ${isSignIn ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/80 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {isSignIn && <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-20" />}
                {isSignIn && <div className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-violet-400 blur-[2px]" />}
                {isSignIn && <div className="absolute bottom-0 left-[20%] right-[20%] h-[1px] bg-slate-900 dark:bg-white" />}
                <span className="relative z-10">Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => { setIsSignIn(false); setShowPassword(false); }}
                className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all duration-500 relative overflow-hidden ${!isSignIn ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-white/80 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {!isSignIn && <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-20" />}
                {!isSignIn && <div className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-violet-400 blur-[2px]" />}
                {!isSignIn && <div className="absolute bottom-0 left-[20%] right-[20%] h-[1px] bg-slate-900 dark:bg-white" />}
                <span className="relative z-10">Sign Up</span>
              </button>
            </div>

            <div className="p-6 md:p-10 bg-gradient-to-b from-slate-50/50 dark:from-white/[0.03] to-transparent">
              <AnimatePresence mode="wait">
                {isSignIn ? (
                  <motion.div
                    key="signin"
                    initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.4 }}
                  >
                    <form onSubmit={handleSubmitSignIn(onSignIn)} className="space-y-6">
                      <div className="space-y-5">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Email Address</Label>
                          <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                            <Input
                              {...registerSignIn('email')}
                              placeholder="johndoe@example.com"
                              className="pl-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                            />
                            {errorsSignIn.email && (
                              <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignIn.email.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <div className="flex justify-between items-center ml-2 mr-2">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50">Password</Label>
                            <button type="button" className="text-[10px] font-black uppercase tracking-[0.1em] text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">Recovery</button>
                          </div>
                          <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                            <Input
                              {...registerSignIn('password')}
                              type={showPassword ? 'text' : 'password'}
                              placeholder="••••••••"
                              className="pl-12 pr-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                            />
                            <button 
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-200/80 dark:bg-white/10 rounded-xl transition-colors text-slate-500 dark:text-violet-200/50 hover:text-violet-600 dark:hover:text-violet-200"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            {errorsSignIn.password && (
                              <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignIn.password.message}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 mt-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] border border-slate-200 dark:border-white/10 group transition-all duration-300 relative overflow-hidden"
                        disabled={isLoading}
                      >
                        <div className="absolute inset-0 bg-slate-300/80 dark:bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                        {isLoading ? (
                          <div className="h-5 w-5 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                        ) : (
                          <span className="flex items-center gap-2 relative z-10">
                            Login
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="signup"
                    initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.4 }}
                  >
                    <form onSubmit={handleSubmitSignUp(onSignUp)} className="space-y-5">
                      <div className="space-y-5">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Full Name</Label>
                          <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                            <Input
                              {...registerSignUp('fullName')}
                              placeholder="Enter your name"
                              className="pl-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                            />
                            {errorsSignUp.fullName && (
                              <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignUp.fullName.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Email Address</Label>
                            <div className="relative group">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                              <Input
                                {...registerSignUp('email')}
                                placeholder="name@example.com"
                                className="pl-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                              />
                              {errorsSignUp.email && (
                                <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignUp.email.message}</p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Phone</Label>
                            <div className="relative group">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                              <Input
                                {...registerSignUp('phone')}
                                placeholder="+1 234 567 8900"
                                className="pl-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                              />
                              {errorsSignUp.phone && (
                                <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignUp.phone.message}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Password</Label>
                            <div className="relative group">
                              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                              <Input
                                {...registerSignUp('password')}
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                className="pl-12 pr-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                              />
                              <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-200/80 dark:bg-white/10 rounded-xl transition-colors text-slate-500 dark:text-violet-200/50 hover:text-violet-600 dark:hover:text-violet-200"
                              >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                              {errorsSignUp.password && (
                                <p className="absolute -bottom-5 left-2 text-[9px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-tight truncate w-[140%]">{errorsSignUp.password.message}</p>
                              )}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-600 dark:text-violet-200/50 ml-2">Confirm</Label>
                            <div className="relative group">
                              <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-200/30 group-focus-within:text-violet-400 transition-colors" />
                              <Input
                                {...registerSignUp('confirmPassword')}
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                className="pl-12 pr-12 h-14 bg-white/50 dark:bg-white/[0.03] hover:bg-white/80 dark:hover:bg-white/[0.05] border-slate-200 dark:border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:border-violet-500 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 shadow-inner"
                              />
                              <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-200/80 dark:bg-white/10 rounded-xl transition-colors text-slate-500 dark:text-violet-200/50 hover:text-violet-600 dark:hover:text-violet-200"
                              >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                              {errorsSignUp.confirmPassword && (
                                <p className="absolute -bottom-5 left-2 text-[10px] text-red-500 dark:text-red-500 dark:text-fuchsia-400 font-bold tracking-wide">{errorsSignUp.confirmPassword.message}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 mt-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] border border-slate-200 dark:border-white/10 group transition-all duration-300 relative overflow-hidden"
                        disabled={isLoading}
                      >
                        <div className="absolute inset-0 bg-slate-300/80 dark:bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                        {isLoading ? (
                          <div className="h-5 w-5 border-2 border-slate-300 dark:border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                        ) : (
                          <span className="flex items-center justify-center gap-2 relative z-10">
                            Create Account
                            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative my-10">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="bg-slate-200/80 dark:bg-white/10" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.2em]">
                  {/* <span className="bg-[#0b0620] px-6 text-violet-200/40 rounded-full border border-slate-200 dark:border-white/5 py-1">Quick Login</span> */}
                </div>
              </div>

              {/* <div className="grid grid-cols-1 gap-3">
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={handleGoogleSignIn}
                  className="h-14 rounded-2xl border-slate-200 dark:border-white/10 bg-white/[0.02] text-white hover:bg-white/[0.05] hover:border-violet-500/30 font-bold transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <Chrome className="w-5 h-5 text-fuchsia-400 group-hover:scale-110 transition-transform" />
                  <span className="opacity-90 tracking-wide">Continue with Google</span>
                </Button>
              </div> */}

              <p className="text-center mt-8 text-[10px] font-bold text-violet-200/30 uppercase tracking-widest leading-loose">
                By proceeding, you accept our <br className="md:hidden" />
                <button type="button" className="text-violet-400 hover:text-white transition-colors hover:underline mx-1">Terms</button> 
                & 
                <button type="button" className="text-violet-400 hover:text-white transition-colors hover:underline mx-1">Privacy</button>
              </p>
            </div>
          </div>
        </div>

        {/* ── Footer Elements ── */}
        <div className="mt-8 flex justify-center">
           <div className="flex items-center gap-6 opacity-30 hover:opacity-80 transition-opacity duration-500 bg-slate-100/80 dark:bg-white/5 px-6 py-2 rounded-full border border-slate-200 dark:border-white/5">
             <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-400">
               <ShieldCheck className="w-3.5 h-3.5" />
               <span className="hidden sm:inline">Secure</span>
             </div>
             <div className="w-[1px] h-3 bg-slate-300/80 dark:bg-white/20" />
             <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400">
               <Zap className="w-3.5 h-3.5" />
               <span className="hidden sm:inline">Lightning</span>
             </div>
             <div className="w-[1px] h-3 bg-slate-300/80 dark:bg-white/20" />
             <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-violet-400">
               <Sparkles className="w-3.5 h-3.5" />
               <span className="hidden sm:inline">Elite</span>
             </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;