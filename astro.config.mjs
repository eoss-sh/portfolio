// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    experimental: {
        fonts: [{
            provider: fontProviders.fontsource(),
            name: 'Fira Code',
            cssVariable: '--font-fira-code',
        }],
    }
});
