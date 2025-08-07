"use client";

import Link from 'next/link';
import { useEffect } from "react";
import { useRouter } from 'next/navigation';
import styles from './page.module.css'; // Keep only if you're using CSS Modules

export default function Home() {
  const router = useRouter();

  // const navigate = (path: string) => {
  //   router.push(path);
  // };

  useEffect(() => {
    router.push('login');
  }, []);
 
  return null;
}
