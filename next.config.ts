/**
 * @format
 * @type {import('next').NextConfig}
 */

import path from 'path';

module.exports = {
    reactStrictMode: true,
    allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev'],
    // experimental: {
    //     missingSuspenseWithCSRBailout: false
    // },
    webpack: (config: any) => {
        config.resolve.alias = {
            ...config.resolve.alias,
            '@packages': path.resolve(__dirname, 'packages')
        };

        config.resolve.alias.canvas = false;
        config.resolve.alias.encoding = false;
        config.module.rules.push({
            test: /\.svg$/i,
            issuer: /\.[jt]sx?$/,
            use: ['@svgr/webpack']
        });
        return config;
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**'
            }
        ]
    },

    redirects: async () => {
        return [
            {
                source: '/',
                destination: '/auth/login',
                permanent: true
            },
            {
                source: '/app',
                destination: '/app/dashboard',
                permanent: true
            }
        ];
    }
};
