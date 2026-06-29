# Spoonacular API: Comprehensive Features List

The Spoonacular API is one of the most robust food, nutrition, and recipe APIs available. It offers a massive database of recipes, ingredients, grocery products, and menu items, along with powerful analysis tools. 

Below is a detailed, categorized feature list of the endpoints available in the Spoonacular API.

---

## 1. Recipes & Cooking
*The core of Spoonacular, allowing you to search, filter, and extract recipe data.*

* **Search Recipes (`GET /recipes/complexSearch`)**: The flagship endpoint. Search for recipes using dozens of parameters including diet, intolerances, macronutrient limits, cuisine, and equipment.
* **Search Recipes by Ingredients (`GET /recipes/findByIngredients`)**: "Pantry chef" feature. Input a list of ingredients you have, and get recipes that use them while minimizing missing ingredients.
* **Search Recipes by Nutrients (`GET /recipes/findByNutrients`)**: Find recipes that fit specific macronutrient and micronutrient ranges.
* **Get Recipe Information (`GET /recipes/{id}/information`)**: Retrieve detailed information about a specific recipe, including price, nutrition, instructions, and ingredients.
* **Get Recipe Information Bulk (`GET /recipes/informationBulk`)**: Fetch data for multiple recipes at once to save API calls.
* **Get Similar Recipes (`GET /recipes/{id}/similar`)**: Suggest recipes similar to a given recipe ID.
* **Get Random Recipes (`GET /recipes/random`)**: Fetch a list of random recipes, optionally filtered by tags (e.g., "vegetarian", "dessert").
* **Autocomplete Recipe Search (`GET /recipes/autocomplete`)**: Get search suggestions as the user types a recipe name.
* **Extract Recipe from Website (`GET /recipes/extract`)**: Pass a URL to a food blog or recipe site, and the API parses the ingredients, instructions, and nutrition automatically.
* **Analyze Recipe Instructions (`POST /recipes/analyzeInstructions`)**: Break down a block of text instructions into structured steps, extracting the ingredients and equipment used in each step.
* **Create Recipe Card (`POST /recipes/visualizeRecipe`)**: Generate a beautiful, embeddable image card summarizing a recipe.

## 2. Ingredients & Pantry
*Tools for mapping, analyzing, and substituting raw ingredients.*

* **Get Ingredient Information (`GET /food/ingredients/{id}/information`)**: Fetch details like estimated cost, typical purchase unit, and macronutrients.
* **Autocomplete Ingredient Search (`GET /food/ingredients/autocomplete`)**: Fast search suggestions for ingredients.
* **Get Ingredient Substitutes (`GET /food/ingredients/substitutes`)**: Find substitutes for a specific ingredient (e.g., "butter" -> "margarine, applesauce").
* **Get Ingredient Substitutes by ID (`GET /food/ingredients/{id}/substitutes`)**: Same as above, but using the specific ingredient ID.
* **Compute Ingredient Amount (`GET /food/ingredients/{id}/amount`)**: Calculate the exact amount of an ingredient needed for a specific target (e.g., "How many grams of flour for 500 calories?").

## 3. Nutrition & Diet
*Deep nutritional analysis for recipes, raw text, and individual items.*

* **Guess Nutrition by Dish Name (`GET /recipes/guessNutrition`)**: Input a dish name (e.g., "Spaghetti Carbonara") and get an estimated macro breakdown.
* **Get Recipe Nutrition Widget (`GET /recipes/{id}/nutritionWidget`)**: Get an HTML/CSS widget visualizing the nutrition of a recipe.
* **Analyze Recipe Nutrition (`POST /recipes/{id}/nutritionWidget.json`)**: Post raw recipe ingredients and instructions to get a full nutritional profile.
* **Map Ingredients to Grocery Products (`POST /food/ingredients/map`)**: Match raw ingredients to specific branded products found in stores.
* **Visualize Equipment (`GET /recipes/{id}/equipmentWidget`)**: Generate a visual widget of equipment needed for a recipe.
* **Visualize Price Breakdown (`GET /recipes/{id}/priceBreakdownWidget`)**: Generate a visual widget showing the cost of each ingredient in a recipe.

## 4. Meal Planning
*Endpoints to create, manage, and calculate meal plans.*

* **Generate Meal Plan (`GET /mealplanner/generate`)**: Automatically generate a daily or weekly meal plan based on a target calorie count and diet (e.g., "2000 calories, paleo").
* **Get Meal Plan Templates (`GET /mealplanner/{username}/templates`)**: Retrieve saved meal plan templates for a user.
* **Add to Meal Plan (`POST /mealplanner/{username}/items`)**: Add a recipe, ingredient, or custom food to a user's meal plan.
* **Get Meal Plan Day (`GET /mealplanner/{username}/day/{date}`)**: Fetch what a user is scheduled to eat on a specific day.
* **Get Meal Plan Week (`GET /mealplanner/{username}/week/{start-date}`)**: Fetch a user's schedule for the week.
* **Shopping List Endpoints**: Generate, get, and manage a consolidated shopping list based on the user's meal plan.

## 5. Grocery Products (Packaged Foods)
*Access to a massive database of UPC/EAN barcode grocery items.*

* **Search Grocery Products (`GET /food/products/search`)**: Search for packaged foods (e.g., "Oreo cookies").
* **Search Grocery Products by UPC (`GET /food/products/upc/{upc}`)**: Scan a barcode to fetch the exact product details.
* **Get Product Information (`GET /food/products/{id}`)**: Get ingredients, nutrition, and dietary badges (e.g., "gluten-free") for a packaged product.

## 6. Menu Items (Restaurants)
*Data for meals served at popular restaurant chains.*

* **Search Menu Items (`GET /food/menuItems/search`)**: Search for dishes at restaurants (e.g., "Big Mac").
* **Get Menu Item Information (`GET /food/menuItems/{id}`)**: Fetch the nutritional breakdown of a specific restaurant dish.
* **Autocomplete Menu Item Search (`GET /food/menuItems/suggest`)**: Search suggestions for restaurant items.

## 7. Wine Pairing
*An intelligent sommelier built into the API.*

* **Get Dish Pairing for Wine (`GET /food/wine/dishes`)**: Find out what dishes pair well with a specific wine (e.g., "Malbec").
* **Get Wine Pairing for Dish (`GET /food/wine/pairing`)**: Find out what wine to serve with a specific dish (e.g., "Steak").
* **Get Wine Recommendation (`GET /food/wine/recommendation`)**: Get a specific bottle recommendation (including price, rating, and description) for a wine varietal.
* **Get Wine Description (`GET /food/wine/description`)**: Fetch tasting notes and descriptions for a specific type of wine.

## 8. AI & Chatbots
*Natural language processing for food queries.*

* **Talk to Chatbot (`GET /food/converse`)**: A conversational endpoint. Send a message like "I want a quick pasta recipe" and get an intelligent, context-aware JSON response you can map to a UI chatbot.
* **Analyze Recipe Search Query (`GET /recipes/queries/analyze`)**: Send a natural language query (e.g., "low carb chicken dinners without dairy") and the API will parse the intent into strict parameters (Diet: low carb, Intolerances: dairy, Query: chicken).
* **Detect Food in Text (`POST /food/detect`)**: Send an unstructured block of text (like a blog post), and the API will identify and extract all food items mentioned.

---
*Note: This list covers the primary functional areas of the Spoonacular API. Some endpoints may have widget variations (HTML/image vs. JSON).*
