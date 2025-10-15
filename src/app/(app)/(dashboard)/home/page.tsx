/** @format */

import HomePage from '@llh/components/ui/dashboard/home';
import { redirect } from 'next/navigation';

export default function Page() {
    try {
        // Read from localStorage is not available server-side; keep default for non-agent SSR
    } catch {}
    return <HomePage />;
}
