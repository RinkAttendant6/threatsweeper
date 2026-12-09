import tseslint from 'typescript-eslint';
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import react from 'eslint-plugin-react';

export default defineConfig([
    globalIgnores(['dist/']),
    {
        files: ['**/*.{js,ts,tsx}'],
        plugins: {
            js,
        },
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            react.configs.flat.recommended,
            react.configs.flat['jsx-runtime'],
        ],
        settings: {
            react: {
                version: 'detect',
            },
        },
        rules: {
            'prefer-const': ['off'],
            '@typescript-eslint/explicit-module-boundary-types': [
                'warn',
                {
                    allowedNames: [
                        'componentDidMount',
                        'componentDidUpdate',
                        'componentWillUnmount',
                        'componentDidCatch',
                        'render',
                        'shouldComponentUpdate',
                    ],
                },
            ],
            'react/button-has-type': ['error'],
            'react/no-multi-comp': ['error'],
            'react/no-unsafe': ['error'],
            'react/prefer-es6-class': ['error'],
            'no-constant-binary-expression': 'off',
            'no-empty-static-block': 'off',
            'no-new-native-nonconstructor': 'off',
            'no-unused-private-class-members': 'off',
        },
    },
    eslintConfigPrettier,
]);
