'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Signin from '@/components/Auth/Signin';
import SignUpForm from '@/components/Auth/SignUpForm';

export default function AuthPage() {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-2 dark:bg-[#020d1a] px-4">
      <div className="w-full max-w-3xl flex rounded-2xl shadow-lg bg-white dark:bg-gray-dark overflow-hidden">
        {/* Left: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8 flex justify-center">
            <Link href="/">
              <Image
                src="/images/logo/logo.svg"
                alt="Logo"
                width={120}
                height={32}
                className="dark:hidden"
              />
              <Image
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={120}
                height={32}
                className="hidden dark:block"
              />
            </Link>
          </div>
          <div className="flex mb-6">
            <button
              className={`flex-1 py-2 font-semibold rounded-l-lg ${tab === 'login' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-2 text-gray-600 dark:text-gray-300'}`}
              onClick={() => setTab('login')}
            >
              Sign In
            </button>
            <button
              className={`flex-1 py-2 font-semibold rounded-r-lg ${tab === 'register' ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-2 text-gray-600 dark:text-gray-300'}`}
              onClick={() => setTab('register')}
            >
              Sign Up
            </button>
          </div>
          {tab === 'login' ? <Signin /> : <SignUpForm />}
        </div>
        {/* Right: Illustration */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-primary/10 to-primary/30">
          <Image
            src="/images/grids/grid-02.svg"
            alt="Illustration"
            width={300}
            height={300}
            className="opacity-80"
          />
        </div>
      </div>
    </div>
  );
} 