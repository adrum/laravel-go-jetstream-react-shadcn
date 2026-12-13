# Laravel for Go + Jetstream React (Mantine) Starter Kit

## Introduction

A React starter kit based on Laravel Jetstream for [Laravel for Go](https://laravel.com/go/docs), providing a robust, modern starting point for building Go applications with a React frontend using [Inertia](https://inertiajs.com).

Inertia allows you to build modern, single-page React applications using classic server-side routing and handlers. This lets you enjoy the frontend power of React combined with the backend productivity of Laravel for Go and lightning-fast Vite compilation.

This starter kit is a port of the [Laravel Jetstream React (Mantine) Starter Kit](https://github.com/adrum/laravel-jetstream-react-mantine) and utilizes React 19, TypeScript, Tailwind, and the [Mantine](https://mantine.dev) component library. Laravel for Go has no Jetstream, Fortify, or Sanctum, so everything they provide lives in the kit's own code: login, registration, password reset, email verification, password confirmation, two-factor authentication, passkeys, teams with roles and email invitations, API tokens with abilities, browser sessions, account deletion, profile photos, and terms of service and privacy policy pages.

## Getting Started

The Laravel installer's `--using` option only supports PHP starter kits, so clone this repository instead:

```bash
git clone https://github.com/adrum/laravel-go-jetstream-react-mantine.git example-app
cd example-app
rm -rf .git && git init

cp .env.example .env
laravel key:generate

npm install
laravel install:features
laravel migrate

laravel dev
```

If you don't have the [Laravel CLI](https://laravel.com/go/docs/installation) installed, use `go run .` in place of `laravel` (for example, `go run . migrate`) and `npm run dev` in place of `laravel dev`.

## Choosing Features

`install:features` asks which authentication and Jetstream features you want to keep, and removes the code, routes, migrations, and tests for anything you leave out. It then removes itself. To skip the prompts, pass your answers as JSON:

```bash
laravel install:features --answers='{"auth_features":["registration","email-verification","2fa","passkeys"],"jetstream_features":["teams","api","account-deletion"]}'
```

Terms of service and profile photos are off by default, as in Jetstream. Selecting them turns them on. You may also turn any feature on or off later in `support/features/features.go`.

Passkeys use the [Laravel Go Passkeys](https://github.com/WendellAdriel/laravel-go-passkeys) package, which needs `APP_URL` to use a domain name such as `localhost` rather than an IP address.

## Documentation

Documentation for Laravel for Go can be found on the [Laravel website](https://laravel.com/go/docs). This project is not an official Laravel starter kit, but most of the documentation for [Jetstream](https://jetstream.laravel.com) applies to its features and frontend.

## Other Starter Kits

Check out my other Laravel starter kits:

- [Laravel React (Mantine) Starter Kit](https://github.com/adrum/laravel-react-mantine-starter-kit): The official Laravel React starter kit, with [Mantine](https://mantine.dev) in place of shadcn/ui.
- [Laravel Go + React (Mantine) Starter Kit](https://github.com/adrum/laravel-go-react-mantine-starter-kit): [Laravel for Go](https://laravel.com/go/docs) and Inertia with [Mantine](https://mantine.dev).
- [Laravel Go + Jetstream React (shadcn/ui) Starter Kit](https://github.com/adrum/laravel-go-jetstream-react-shadcn): This kit's Go backend with [shadcn/ui](https://ui.shadcn.com).
- [Laravel Rust + React (Mantine) Starter Kit](https://github.com/adrum/laravel-rust-react-mantine-starter-kit): [Laravel for Rust](https://laravel.com/rust/docs) and Inertia with [Mantine](https://mantine.dev).
- [Laravel Jetstream + React (TypeScript) Starter Kit](https://github.com/adrum/laravel-jetstream-react-typescript): Jetstream and Inertia with [HeadlessUI](https://headlessui.com), the closest match to what Jetstream generates.
- [Laravel Jetstream + React (Mantine) Starter Kit](https://github.com/adrum/laravel-jetstream-react-mantine): Jetstream and Inertia with [Mantine](https://mantine.dev).
- [Laravel Jetstream + React (shadcn/ui) Starter Kit](https://github.com/adrum/laravel-jetstream-react-shadcn): Jetstream and Inertia with [shadcn/ui](https://ui.shadcn.com).

## License

The Laravel for Go + Jetstream React (Mantine) starter kit is open-sourced software licensed under the MIT license.
