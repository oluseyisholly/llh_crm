import '../polyfills/self';
import './globals.css';
import Providers from './provider';
import { aptos } from '@llh/fonts/aptos';
import 'froala-editor/css/froala_style.min.css';
import 'froala-editor/css/froala_editor.pkgd.min.css';

// const geistSans = Geist({
//     variable: '--font-geist-sans',
//     subsets: ['latin']
// });

// const geistMono = Geist_Mono({
//     variable: '--font-geist-mono',
//     subsets: ['latin']
// });

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <title>PRISM</title>
            <body className={`${aptos.variable} antialiased`}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
