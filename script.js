// Fetch and display meal categories
const fetchIteams = async () => {
    const response = await featch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    const data = await response.json();
    return data;
};
fetchIteams()
    .then((data) => {
        displayItems(data);
        itemsOfList(data);
    })
    .catch((err) => console.log(err));

    // Render category cards
    async function displayItems(params) {
        const container = document.getElementById("items-container");
        container.innerHTML = "";
        const text = document.createElement("h2")
        text.className = "heading";
        text.innerText = "Categories";
        container.appendChild(text);

        data.categories.forEach((category) => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
            <img src="${category.strCategoryThumb}" class="card-img-top" alt="${category.strCategory}">
            <h5 class ="card-title">${category.strCategory}</h5>
            `;

        })
    }

    // Create offcanvas menu and button 
    const nav = document.getElementById("navbar");
    

