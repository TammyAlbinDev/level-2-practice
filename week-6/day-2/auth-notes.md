# Week 6 Day 2 — Auth Notes

## API key

An API key is a secret code that identifies my account or project when I make a request to an API. I need to keep it private so other people cannot use it.

## OAuth

OAuth allows one website or application to access another service with my permission without sharing my password. An example is signing in with Google.

## JWT

A JWT is a signed token that can be given to me after I log in. It helps the server verify who I am and what I am allowed to access.

## Where did my key live today?

My API key was stored in the config.js file on my computer. It does not get pushed to GitHub because config.js is listed in the .gitignore file.

## Could I put this page on GitHub Pages? Why not?

No, because someone could open the browser's developer tools and see my API key in the request headers. I would need a server-side proxy to keep my API key private.