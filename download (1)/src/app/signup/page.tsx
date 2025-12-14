'use client';
import AuthForm from '@/components/auth/auth-form';

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <AuthForm type="signup" />
    </div>
  );
}
