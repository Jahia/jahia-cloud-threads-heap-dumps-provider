/// <reference types="vitest/config" />
import {defineConfig} from 'vite';
import jahiaFederationPlugin from '@jahia/vite-federation-plugin';
import sbom from 'rollup-plugin-sbom';

// The federation plugin builds the remote for the app-shell (production React, emitted assets):
// Vitest runs the sources as they are, without it.
const isVitest = Boolean(process.env.VITEST);

export default defineConfig({
    build: {
        outDir: 'src/main/resources/javascript/apps'
    },
    plugins: isVitest ? [] : [
        jahiaFederationPlugin({
            exposes: {
                './init': './src/javascript/init.js'
            }
        }),
        sbom({specVersion: '1.4', rootComponentType: 'library', outDir: 'bom'})
    ],
    test: {
        root: 'src/javascript',
        environment: 'jsdom',
        globals: true
    }
});
