'use client';

import { Menu } from 'lucide-react';
import { motion } from 'motion/react';
// import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

// import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  // SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';

import { navigationData } from '@/constants/navigation-data';

const Navbar = () => {
  return (
    <motion.header className='fixed top-4 right-4 left-4 z-50'>
      <div className='flex-between rounded-full border border-neutral-700 bg-neutral-900/60 px-4 py-2 shadow-md backdrop-blur-md md:max-w-1/2 md:mx-auto overflow-hidden'>
        {/* logo */}
        <span className='text-xl font-bold tracking-tight text-white max-md:text-lg'>
          AryaFM
        </span>
        {/* Desktop Nav */}
        <nav className='hidden md:block'>
          <ul className='flex-start'>
            {navigationData.map((data) => (
              <li key={data.label}>
                <Link href={data.href} className='hover:text-primary-200 p-4'>
                  {data.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Menu className='cursor-pointer lg:hidden' />
          </SheetTrigger>
          <SheetContent
            side='right'
            className='rounded-l-lg border-l border-neutral-800 bg-neutral-950/80 px-6 py-8 shadow-xl backdrop-blur-md'
          >
            {/* Logo */}
            <div className='mb-8'>
              <span className='text-xl font-bold tracking-tight text-white'>
                AryaFM
              </span>
            </div>

            {/* Navlink */}
            <nav>
              <ul className='flex flex-col gap-6'>
                {navigationData.map((data) => (
                  <li key={data.label}>
                    <SheetClose asChild>
                      <Link
                        href={data.href}
                        className='hover:text-primary-200 text-lg text-white transition-colors'
                      >
                        {data.label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
};

export default Navbar;
