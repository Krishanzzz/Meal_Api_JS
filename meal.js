function Search(){
    let resultDiv = document.getElementById("result");
    let searchType = document.getElementById("meal-select").value;
    let mealInput = document.getElementById("meal_ip").value;

    if(searchType === ""){
        alert("Please select a search type.");
        return;
    }

    let url = "";

    switch(searchType){
        case "name":
            url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealInput}`;
            break;
        
        case "first_letter":
            url = `https://www.themealdb.com/api/json/v1/1/search.php?f=${mealInput}`;
            break;

        case "category":
            url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${mealInput}`;
            break;

        case "area":
            url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${mealInput}`;
            break;

        default:
            alert("Invalid search type.");
            return;
    }

    fetch(url)
    .then(response => response.json())
    .then(data => displayData(data))
    .catch(error => {
        console.error("Error fetching data:", error);
        resultDiv.innerHTML = "<p>Error fetching data. Please try again later.</p>";
    });

}

function displayData(data){
    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = ""; 

    if(!data.meals){
        resultDiv.innerHTML = "<p>No meals found.</p>";
        return;
    }

    data.meals.forEach(meal => {
        let mealname = meal.strMeal;
        let mealCategory = meal.strCategory ? meal.strCategory : "N/A";
        let mealArea = meal.strArea ? meal.strArea : "N/A";
        let mealImg = meal.strMealThumb;

        resultDiv.innerHTML += `
            <div class="meal-card">
                <img src="${mealImg}" alt="${mealname}" class="meal-image">
                <h2><b>Meal Name:</b> ${mealname}</h2>
                <p><b>Category:</b> ${mealCategory}</p>
                <p><b>Area:</b> ${mealArea}</p>
            </div>
            `;
    });

}

fun