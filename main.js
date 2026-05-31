const API = "http://localhost:3000/cars";

const form = document.querySelector("#form");
const carsBlock = document.querySelector("#cars");

async function getCars() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Ошибка получения данных");
        }

        const cars = await response.json();

        renderCars(cars);

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function createCar(car) {
    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(car)
        });

        if (!response.ok) {
            throw new Error("Ошибка создания");
        }

        getCars();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function deleteCar(id) {
    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Ошибка удаления");
        }

        getCars();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

function renderCars(cars) {
    carsBlock.innerHTML = "";

    cars.forEach(car => {
        carsBlock.innerHTML += `
            <div class="card">
                <img src="${car.image}" alt="${car.title}">
                
                <div class="card-content">
                    <h2>${car.title}</h2>
                    <p><b>Brand:</b> ${car.brand}</p>
                    <p><b>Model:</b> ${car.model}</p>
                    <p><b>Price:</b> $${car.price}</p>
                </div>

                <button
                    class="delete"
                    onclick="deleteCar(${car.id})"
                >
                    Удалить
                </button>
            </div>
        `;
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const car = {
        title: title.value,
        brand: brand.value,
        model: model.value,
        image: image.value,
        price: Number(price.value)
    };

    createCar(car);

    form.reset();
});

getCars();