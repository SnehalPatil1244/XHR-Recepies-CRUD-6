const cl = console.log;

const recipeForm = document.getElementById('recipeForm')
const namecontrol = document.getElementById('name')
const cuisinecontrol = document.getElementById('cuisine')
const imagecontrol = document.getElementById('image')
const prepTimecontrol = document.getElementById('prepTime')
const cookTimecontrol = document.getElementById('cookTime')
const difficultycontrol = document.getElementById('difficulty')
const ingredientscontrol = document.getElementById('ingredients')
const instructionscontrol = document.getElementById('instructions')
const recipeContainer = document.getElementById('recipeContainer')
const spinner = document.getElementById('spinner')
const Updaterecipe = document.getElementById('Updaterecipe')
const addrecipe = document.getElementById('addrecipe')

const BASE_URL = `https://dummyjson.com`
const RECIPE_URL = `https://dummyjson.com/recipes`



function snacbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}

//Read

function createrecipecard(arr) {
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `
         <div class="col-md-4 mb-4" id="${arr[i].id}">
                <div class="card recipe-card shadow h-100">
                    <img src="${arr[i].image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${arr[i].name}</h5>
                        <p>
                            <b>Cuisine:</b> ${arr[i].cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${arr[i].difficulty}
                        </p>
                        <p>
                            ⭐ ${arr[i].rating} (${arr[i].reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${arr[i].prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${arr[i].cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${arr[i].servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                       <ul>
                            ${arr[i].ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${arr[i].instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>
            </div>
            </div>
        `
    }
    recipeContainer.innerHTML = result;
}



function fetchBlog() {
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('GET', RECIPE_URL, true);
    xhr.send(null);
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let recipesArr = JSON.parse(xhr.response)
            cl(recipesArr)
            createrecipecard(recipesArr.recipes)
            spinner.classList.add('d-none')

        } else {
            snacbar(`something went wrong !!`, 'error')
            spinner.classList.add('d-none')
        }
    }

}

fetchBlog()


//create

function onrecipesubmit(eve) {
    eve.preventDefault()
    const recipe_obj = {
        name: namecontrol.value,
        ingredients: [
            ingredientscontrol.value
        ],
        instructions: [
            instructionscontrol.value
        ],
        prepTimeMinutes: prepTimecontrol.value,
        cookTimeMinutes: cookTimecontrol.value,
        servings: 4,
        difficulty: difficultycontrol.value,
        cuisine: cuisine.value,
        caloriesPerServing: 300,
        tags: ["Pizza", "Italian"],
        userId: 166,
        image: imagecontrol.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: ["Dinner"]
    };

    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('POST', `${RECIPE_URL}/add`, true)
    xhr.send(JSON.stringify(recipe_obj))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            recipeForm.reset()
            let res = JSON.parse(xhr.response)
            let col = document.createElement('div')
            col.className = 'col-md-4 mb-4'
            col.id = res.id
            col.innerHTML = `<div class="card recipe-card shadow h-100">
                    <img src="${recipe_obj.image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${recipe_obj.name}</h5>
                        <p>
                            <b>Cuisine:</b> ${recipe_obj.cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${recipe_obj.difficulty}
                        </p>
                        <p>
                            ⭐ ${recipe_obj.rating} (${recipe_obj.reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${recipe_obj.prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${recipe_obj.cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${recipe_obj.servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                         <ul>
                            ${recipe_obj.ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${recipe_obj.instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>`

            recipeContainer.prepend(col)
            spinner.classList.add('d-none')
            snacbar(`the new recipe with id ${res.id} is Added successfully !!!!`, 'success')

        } else {
            snacbar(`sonething went Wrong!!`, 'error')
            spinner.classList.add('d-none')
        }
    }
}


//edit

function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/recipes/${EDIT_ID}`
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()
    xhr.open('GET', EDIT_URL, true)
    xhr.send(null)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let recipe_obj = JSON.parse(xhr.response)

            imagecontrol.value = recipe_obj.image
            namecontrol.value = recipe_obj.name
            cuisinecontrol.value = recipe_obj.cuisine
            difficultycontrol.value = recipe_obj.difficulty
            prepTimecontrol.value = recipe_obj.prepTimeMinutes
            cookTimecontrol.value = recipe_obj.cookTimeMinutes
            ingredientscontrol.value = recipe_obj.ingredients.join(',')
            instructionscontrol.value = recipe_obj.instructions.join(',')

            Updaterecipe.classList.remove('d-none')
            addrecipe.classList.add('d-none')

            spinner.classList.add('d-none')
            snacbar(`The recipe with id ${EDIT_ID} is Patched successfully !!!`, 'success')


        } else {
            spinner.classList.add('d-none')
        }
    }

}


function onrecipeupdate() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATED_OBJ = {
        image: imagecontrol.value,
        name: namecontrol.value,
        cuisine: cuisinecontrol.value,
        difficulty: difficultycontrol.value,
        prepTimeMinutes: prepTimecontrol.value,
        cookTimeMinutes: cookTimecontrol.value,
        ingredients: ingredientscontrol.value.split(','),
        instructions: instructionscontrol.value.split(',')
    }

    let UPDATED_URL = `${BASE_URL}/recipes/${UPDATE_ID}`
    let xhr = new XMLHttpRequest()
    xhr.open('PATCH', UPDATED_URL, true)
    xhr.send(JSON.stringify(UPDATED_OBJ))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)

            recipeForm.reset()

            let col = document.getElementById(UPDATE_ID)
            col.innerHTML = `
        <div class="card recipe-card shadow h-100">
                    <img src="${UPDATED_OBJ.image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${UPDATED_OBJ.name}</h5>
                        <p>
                            <b>Cuisine:</b> ${UPDATED_OBJ.cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${UPDATED_OBJ.difficulty}
                        </p>
                        <p>
                            ⭐ ${UPDATED_OBJ.rating} (${UPDATED_OBJ.reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${UPDATED_OBJ.prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${UPDATED_OBJ.cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${UPDATED_OBJ.servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                         <ul>
                            ${UPDATED_OBJ.ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${UPDATED_OBJ.instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>`

            Updaterecipe.classList.add('d-none')
            addrecipe.classList.remove('d-none')

            spinner.classList.add('d-none')
            snacbar(`The New Recipe With id ${UPDATE_ID} is Updated Successfully !!!`, 'success')


        } else {
            spinner.classList.add('d-none')
        }
    }
}

//remove

function onRemove(ele) {
    Swal.fire({
        title: 'Are You Sure , You Want to remove this post ?',
        showCancelButton: true,
        confirmButtonText: 'Remove'
    }).then(result => {
        cl(result)
        if (result.isConfirmed) {
            let REMOVE_ID = ele.closest('.col-md-4').id
            let REMOVE_URL = `${BASE_URL}/recipes/${REMOVE_ID}`

            spinner.classList.remove('d-none')

            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', REMOVE_URL, true)
            xhr.send()

            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status <= 299) {
                    ele.closest('.col-md-4').remove()

                    snacbar(`The Recipe with id ${REMOVE_ID} is Remove Successfully !!!`, 'success')
                    spinner.classList.add('d-none')
                } else {
                    snacbar('something Went Wrong!!!', 'error')
                    spinner.classList.add('d-none')
                }
            }
        }
    })


}
recipeForm.addEventListener('submit', onrecipesubmit)
Updaterecipe.addEventListener('click', onrecipeupdate)


