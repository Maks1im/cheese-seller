const cheeseCards = document.querySelector(".cheese__cards");

function fetchCheese() {
    fetch("https://cheese-api.onrender.com/cheeses")
    .then(response => response.json())
    .then(data => {
        data.forEach(cheese => {
            const cheeseInfo = document.createElement("div");
            cheeseInfo.innerHTML = `
                <img src="${cheese.image}" width="300" alt="${cheese.name}"/>
                <h2>${cheese.name}</h2>
                <p>${cheese.description}</p>
            `;
            cheeseCards.appendChild(cheeseInfo);
        })
    })
}

fetchCheese();