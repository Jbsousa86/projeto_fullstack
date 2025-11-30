import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const api = axios.create({
    baseURL: 'http://localhost:3001',
});

async function testCreateMeal() {
    try {
        // 1. Create a user
        console.log("Creating user...");
        const userResponse = await api.post('/users', {
            name: "Debug User",
            email: `debug-${uuidv4()}@test.com`,
            password: "password"
        });
        const userId = userResponse.data.id;
        console.log("User created:", userId);

        // 2. Create a meal
        console.log("Creating meal...");
        const mealData = {
            name: "Debug Meal",
            description: "Testing API",
            date_time: new Date().toISOString(),
            is_on_diet: true
        };

        const mealResponse = await api.post('/meals', mealData, {
            headers: {
                'user-id': userId
            }
        });

        console.log("Meal created successfully:", mealResponse.data);

    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
}

testCreateMeal();
