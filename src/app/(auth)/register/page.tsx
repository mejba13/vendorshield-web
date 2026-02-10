'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Loader2, Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useAuthStore } from '@/store/auth-store';
import { mockUser } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

/* ─── Schema ─── */
const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    organizationName: z
      .string()
      .min(2, 'Organization name must be at least 2 characters'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
    agreeToTerms: z
      .boolean()
      .refine((val) => val, 'You must agree to the terms'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const passwordRequirements = [
  { regex: /.{8,}/, label: 'At least 8 characters' },
  { regex: /[A-Z]/, label: 'One uppercase letter' },
  { regex: /[a-z]/, label: 'One lowercase letter' },
  { regex: /[0-9]/, label: 'One number' },
];

/* ─── Animation Variants ─── */
const ease = [0.25, 0.46, 0.45, 0.94] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease },
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      organizationName: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  const watchPassword = watch('password', '');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const newUser = {
        ...mockUser,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
      };
      login(newUser, 'mock_access_token', 'mock_refresh_token');
      router.push('/dashboard');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const passedRequirements = passwordRequirements.filter((req) =>
    req.regex.test(watchPassword)
  ).length;
  const strengthPercent = (passedRequirements / passwordRequirements.length) * 100;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="space-y-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">
          Create an account
        </h1>
        <p className="text-muted-foreground text-sm">
          Start your 14-day free trial. No credit card required.
        </p>
      </motion.div>

      {/* SSO Buttons */}
      <motion.div variants={itemVariants} className="grid gap-3">
        <Button
          variant="outline"
          className="w-full h-11 text-sm font-medium border-border/60 hover:bg-accent/50 transition-all duration-200"
          disabled={isLoading}
        >
          <svg
            className="mr-2.5 h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0C5.389 0 0 5.389 0 12s5.389 12 12 12 12-5.389 12-12S18.611 0 12 0zm0 18c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z" />
          </svg>
          Sign up with Okta
        </Button>
        <Button
          variant="outline"
          className="w-full h-11 text-sm font-medium border-border/60 hover:bg-accent/50 transition-all duration-200"
          disabled={isLoading}
        >
          <svg
            className="mr-2.5 h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11.4 24H0V12.6L11.4 24zM24 24H12.6L24 12.6V24zM0 0h11.4L0 11.4V0zm24 0v11.4L12.6 0H24z" />
          </svg>
          Sign up with Microsoft
        </Button>
      </motion.div>

      {/* Divider */}
      <motion.div variants={itemVariants} className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with email
          </span>
        </div>
      </motion.div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Fields */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-sm font-medium">
              First name
            </Label>
            <Input
              id="firstName"
              placeholder="John"
              className="h-11 input-premium"
              {...register('firstName')}
              disabled={isLoading}
            />
            {errors.firstName && (
              <p className="text-xs text-destructive">
                {errors.firstName.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-sm font-medium">
              Last name
            </Label>
            <Input
              id="lastName"
              placeholder="Doe"
              className="h-11 input-premium"
              {...register('lastName')}
              disabled={isLoading}
            />
            {errors.lastName && (
              <p className="text-xs text-destructive">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </motion.div>

        {/* Email */}
        <motion.div variants={itemVariants} className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            Work email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="name@company.com"
            className="h-11 input-premium"
            {...register('email')}
            disabled={isLoading}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </motion.div>

        {/* Organization */}
        <motion.div variants={itemVariants} className="space-y-2">
          <Label htmlFor="organizationName" className="text-sm font-medium">
            Organization name
          </Label>
          <Input
            id="organizationName"
            placeholder="Acme Corp"
            className="h-11 input-premium"
            {...register('organizationName')}
            disabled={isLoading}
          />
          {errors.organizationName && (
            <p className="text-xs text-destructive">
              {errors.organizationName.message}
            </p>
          )}
        </motion.div>

        {/* Password */}
        <motion.div variants={itemVariants} className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className="h-11 pr-10 input-premium"
              {...register('password')}
              disabled={isLoading}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>

          {/* Password Strength Bar */}
          {watchPassword.length > 0 && (
            <div className="space-y-2.5 mt-2.5">
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500 ease-out',
                    strengthPercent <= 25 && 'bg-destructive',
                    strengthPercent > 25 && strengthPercent <= 50 && 'bg-orange-500',
                    strengthPercent > 50 && strengthPercent <= 75 && 'bg-amber-500',
                    strengthPercent > 75 && 'bg-emerald-500'
                  )}
                  style={{ width: `${strengthPercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {passwordRequirements.map((req) => {
                  const met = req.regex.test(watchPassword);
                  return (
                    <div
                      key={req.label}
                      className={cn(
                        'flex items-center gap-1.5 text-xs transition-colors duration-200',
                        met ? 'text-emerald-500' : 'text-muted-foreground/60'
                      )}
                    >
                      <div
                        className={cn(
                          'flex items-center justify-center w-3.5 h-3.5 rounded-full border transition-all duration-200',
                          met
                            ? 'bg-emerald-500 border-emerald-500'
                            : 'border-muted-foreground/30'
                        )}
                      >
                        {met && <Check className="h-2 w-2 text-white" />}
                      </div>
                      {req.label}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </motion.div>

        {/* Confirm Password */}
        <motion.div variants={itemVariants} className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm password
          </Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="h-11 input-premium"
            {...register('confirmPassword')}
            disabled={isLoading}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-destructive">
              {errors.confirmPassword.message}
            </p>
          )}
        </motion.div>

        {/* Terms */}
        <motion.div
          variants={itemVariants}
          className="flex items-start space-x-2"
        >
          <Checkbox id="agreeToTerms" {...register('agreeToTerms')} />
          <Label
            htmlFor="agreeToTerms"
            className="text-sm font-normal leading-snug"
          >
            I agree to the{' '}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </Label>
        </motion.div>
        {errors.agreeToTerms && (
          <p className="text-xs text-destructive">
            {errors.agreeToTerms.message}
          </p>
        )}

        {/* Submit */}
        <motion.div variants={itemVariants}>
          <Button
            type="submit"
            className="w-full h-11 text-sm font-semibold shadow-lg shadow-primary/20 group"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Create account
            {!isLoading && (
              <ArrowRight className="ml-2 h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p
        variants={itemVariants}
        className="text-center text-sm text-muted-foreground"
      >
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-primary font-medium hover:text-primary/80 transition-colors"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
