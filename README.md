# DeckForge Frontend

Build, manage and share Yu-Gi-Oh! decks with **DeckForge**.

This repository contains the client-side application built with Vue 3 and TypeScript.

## Features

- Browse and search Yu-Gi-Oh! cards
- View detailed card information
- Browse public decks
- Build and manage decks
- Copy public decks into your personal collection
- User authentication and protected functionality
- Responsive user interface
- Communication with backend REST API

## Technologies

- Vue 3
- TypeScript
- Bootstrap
- Axios
- Vue Router

## Backend

The Vue app connects to the Spring Boot backend at `http://localhost:8080` by default.
Set `VITE_API_URL` to use a different backend address.

## Project Setup

### Install dependencies

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun run dev
```

### Type-Check, Compile and Minify for Production

```sh
bun run build
```
