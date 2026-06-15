// Smooth button effect

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(0.95)";

        setTimeout(() => {

            button.style.transform = "scale(1)";

        }, 150);

    });

});


// Navbar shadow on scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow = "0 0 20px #8b5cf6";

    }

    else{

        nav.style.boxShadow = "none";

    }

});


// Search Function

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        let title = card.querySelector("h2").innerText.toLowerCase();

        if(title.includes(filter)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});

const menuToggle = document.querySelector(".menu-toggle");

const menu = document.querySelector("ul");

menuToggle.addEventListener("click", ()=>{

if(menu.style.display==="flex"){

menu.style.display="none";

}

else{

menu.style.display="flex";

menu.style.flexDirection="column";

}

});

const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light-mode");

});