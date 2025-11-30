const BASE_URL = "http://localhost:3001";

async function runTests() {
    console.log("Starting tests...");

    // 1. Criando Usuário
    console.log("\n1. Creating User...");
    const userRes = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Test User", email: "test@example.com", password: "password123" }),
    });
    const userData = await userRes.json();
    if (userRes.status !== 201) {
        console.error("Failed to create user:", userData);
        return;
    }
    console.log("User created:", userData);
    const userId = userData.id;

    // 2. Login (Session)
    console.log("\n2. Logging in...");
    const sessionRes = await fetch(`${BASE_URL}/users/session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "test@example.com", password: "password123" }),
    });
    const sessionData = await sessionRes.json();
    if (sessionRes.status !== 200) {
        console.error("Failed to login:", sessionData);
        return;
    }
    console.log("Logged in:", sessionData);

    // 3. Create Meal(Criando Refeição)
    console.log("\n3. Creating Meal...");
    const mealRes = await fetch(`${BASE_URL}/meals`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "user-id": userId },
        body: JSON.stringify({
            name: "Lunch",
            description: "Chicken and rice",
            date_time: new Date().toISOString(),
            is_on_diet: true,
        }),
    });
    const mealData = await mealRes.json();
    if (mealRes.status !== 201) {
        console.error("Failed to create meal:", mealData);
        return;
    }
    console.log("Meal created:", mealData);
    const mealId = mealData.id;

    // 4. List Meals(Listando Refeições)
    console.log("\n4. Listing Meals...");
    const listRes = await fetch(`${BASE_URL}/meals`, {
        headers: { "user-id": userId },
    });
    const listData = await listRes.json();
    console.log("Meals list:", listData);
    if (listData.length !== 1) console.error("Expected 1 meal");

    // 5. Get Single Meal
    console.log("\n5. Getting Single Meal...");
    const getRes = await fetch(`${BASE_URL}/meals/${mealId}`, {
        headers: { "user-id": userId },
    });
    const getData = await getRes.json();
    console.log("Meal data:", getData);

    // 6. Update Meal(Atualizando Refeição)
    console.log("\n6. Updating Meal...");
    const updateRes = await fetch(`${BASE_URL}/meals/${mealId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "user-id": userId },
        body: JSON.stringify({
            name: "Dinner",
            description: "Pizza",
            date_time: new Date().toISOString(),
            is_on_diet: false,
        }),
    });
    if (updateRes.status !== 204) {
        console.error("Failed to update meal");
    } else {
        console.log("Meal updated successfully");
    }

    // 7. Metrics
    console.log("\n7. Getting Metrics...");
    const metricsRes = await fetch(`${BASE_URL}/meals/metrics/overview`, {
        headers: { "user-id": userId },
    });
    const metricsData = await metricsRes.json();
    console.log("Metrics:", metricsData);

    // 8. Delete Meal
    console.log("\n8. Deleting Meal...");
    const deleteRes = await fetch(`${BASE_URL}/meals/${mealId}`, {
        method: "DELETE",
        headers: { "user-id": userId },
    });
    if (deleteRes.status !== 204) {
        console.error("Failed to delete meal");
    } else {
        console.log("Meal deleted successfully");
    }

    console.log("\nTests completed!");
}

runTests();
