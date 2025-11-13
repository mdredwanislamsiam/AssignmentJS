document.getElementById("searchbtn").addEventListener("click", (e) => {
    const searchfor = document.getElementById("searchbar").value; 
    if (!searchfor) {
        alert()
    }
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchfor}`)
        .then((res) => res.json())
        .then((data) => showsearch(data)); 
    
    document.getElementById("searchbar").value = ""; 
}); 

const showsearch = (data) => {
    const container = document.getElementById("food-container");
    
    container.innerHTML = ""; 

    if (!data.meals) {
        container.innerHTML = ` <h1> No Food Found! </h1>`; 
        return; 
    }

    data.meals.forEach((element) => {
        const div = document.createElement("div"); 
        div.classList.add("foods");
        div.addEventListener("click", () => showdetails(element)); 
        div.innerHTML = `
            <img class="food-img" src="${element.strMealThumb}" alt="food-pic" />
            <h2 class="food-name" >${element.strMeal.slice(0, 20)}</h2>
        `;
        container.appendChild(div); 
    });

}

const showdetails = (element) => { 
    const container = document.getElementById("details-container"); 
    container.innerHTML = "";
    const ingredients = []; 
    for (let i = 1; i <= 20; i++){
        const ingredient = element[`strIngredient${i}`]; 
        if (ingredient) {
            ingredients.push(`<li>${ingredient}</li>`); 
        }
    }

    const div = document.createElement("div");
    div.classList.add("food-detail");
    div.innerHTML = `
            <img class="food-img" src="${element.strMealThumb}" alt="food-pic" />
            <h3 class="ingred-name" >${element.strMeal.slice(0, 20)}</h3>
            <h5 class="ingred">Ingredients</h5>
            <ul class="ingredient-list">
                ${ingredients.join("")}
            </ul>
        `;
    container.appendChild(div); 

}