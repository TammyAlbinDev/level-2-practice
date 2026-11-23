
# Week 5 Day 2 — Three requests, side by side

Fill this in from Postman or Bruno. **Never paste your API key in this file.**
This repo is public: anyone on the internet can read it.
Write `{{gemini_key}}` (the variable's name) instead.

| | Weather request | AI request | Add a dish |
| --- | --- | --- | --- |
| Method (GET / POST) | GET | POST | POST |
| Endpoint | `https://api.open-meteo.com/v1/forecast` | `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent` | `https://dummyjson.com/recipes/add` |
| Where the details go | Query parameters | JSON body | JSON body |
| Headers I needed | None | `x-goog-api-key: {{gemini_key}}` | `Content-Type: application/json` |
| Does it need a key? | No | Yes | No |
| Status I got | 200 OK | 200 OK | 201 Created |
| The part of the response I care about | `current.temperature_2m` | `candidates[0].content.parts[0].text` | `id` |

## What was different?

The weather GET request gets weather information, while the AI POST request sends a question and gets an AI-generated answer. The Add a dish POST request sends a recipe to an API, but it only simulates creating the recipe.

## Did my dish really save?

The Get my dish request returned 404 Not Found. This tells me the recipe was not permanently saved because DummyJSON only simulates creating new recipes.

## Extra (if you finish early)

- Send the same prompt twice. Is the answer the same? Why might that be?
- Try a different model name in the address. What changed in the response?
