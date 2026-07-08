# React Theme Provider 🌓

A simple dark mode toggle for React and Tailwind CSS. This is a lightweight theme provider that saves user preferences to localStorage and switches between light and dark modes seamlessly.

## What does it do?

It gives you an easy way to add a theme toggle to your React app. Users can switch between light and dark mode, and their preference is remembered the next time they visit. Built with React's Context API, so no external dependencies needed.

## Key Features

- **Works with Tailwind CSS** - Uses the native `dark:` utilities from Tailwind
- **Saves user preference** - Remembers what theme the user picked using localStorage
- **React Context** - Built on React's Context API, so it's performant and simple
- **TypeScript ready** - Fully typed if you want to use it
- **No dependencies** - Just React, nothing else

## How to set it up

You'll need to create a ThemeProvider component that manages your theme state. Wrap your app with it, add a small CSS line to enable Tailwind's dark mode utilities, and then use the `useTheme` hook anywhere you need to access or change the theme.

The provider watches for theme changes, adds or removes the `dark` class on your HTML element, and saves the preference to localStorage. Pretty straightforward.

## Using it

Once it's set up, you can use the `useTheme` hook to toggle between themes. You can also use Tailwind's `dark:` prefix on any element to style it differently when dark mode is active.

It's designed to be minimal and get out of your way. Everything you need is just the hook and some class names on your elements.
