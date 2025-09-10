import localFont from 'next/font/local';

export const aptos = localFont({
    src: [
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos.ttf',
            weight: '400',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-italic.ttf',
            weight: '400',
            style: 'italic'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-light.ttf',
            weight: '300',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-light-italic.ttf',
            weight: '300',
            style: 'italic'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-semibold.ttf',
            weight: '600',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-bold.ttf',
            weight: '700',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-extrabold.ttf',
            weight: '800',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-extrabold-italic.ttf',
            weight: '800',
            style: 'italic'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-extrabold-italic-2.ttf',
            weight: '800',
            style: 'italic'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-black.ttf',
            weight: '900',
            style: 'normal'
        },
        {
            path: '../../public/fonts/aptos/fonnts.com-aptos-black-italic.ttf',
            weight: '900',
            style: 'italic'
        }
    ],
    variable: '--font-aptos',
    display: 'swap'
});
