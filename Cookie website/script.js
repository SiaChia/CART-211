/* Choose a cookie */

function chooseCookie(cookie) {

    localStorage.setItem("cookie", cookie);

    if (cookie === "Strawberry") {

        window.location.href = "strawberry1.html";

    }

    else if (cookie === "Chocolate Chip") {

        window.location.href = "chocolate1.html";

    }

}


/* Choose a specific strawberry cookie */

function chooseOption(cookie) {

    localStorage.setItem("strawberryCookie", cookie);

    window.location.href = "strawberry2.html";

}


/* Choose the cookie texture */

function chooseTexture(texture) {

    localStorage.setItem("strawberryTexture", texture);

    window.location.href = "strawberry3.html";

}


/* Choose frosting or no frosting */

function chooseFrosting(frosting) {

    localStorage.setItem("strawberryFrosting", frosting);

    window.location.href = "strawberry4.html";

}

// Choose a chocolate chip cookie

function chooseChocolateCookie(cookie) {

    // Save the selected cookie
    localStorage.setItem("chocolateCookie", cookie);

    // Go to the next question
    window.location.href = "chocolate2.html";

}

// Choose chocolate chip cookie texture

function chooseChocolateTexture(texture) {

    // Save the selected texture
    localStorage.setItem("chocolateTexture", texture);

    // Go to the next question
    window.location.href = "chocolate3.html";

}

function chooseChocolateFrosting(frosting) {
    localStorage.setItem("chocolateFrosting", frosting);
    window.location.href = "receipt.html";
}

// Create the personalized cookie receipt

document.addEventListener("DOMContentLoaded", function () {

    // Get the saved cookie choices
    let cookie = localStorage.getItem("cookie");

    let cookieType;
    let texture;
    let frosting;

    // Get strawberry choices
    if (cookie === "Strawberry") {

        cookieType = localStorage.getItem("strawberryCookie");
        texture = localStorage.getItem("strawberryTexture");
        frosting = localStorage.getItem("strawberryFrosting");

    }

    // Get chocolate chip choices
    else if (cookie === "Chocolate Chip") {

        cookieType = localStorage.getItem("chocolateCookie");
        texture = localStorage.getItem("chocolateTexture");
        frosting = localStorage.getItem("chocolateFrosting");

    }

    // Display the choices on the receipt
    document.getElementById("receipt-cookie").textContent = cookie || "Not selected";

    document.getElementById("receipt-type").textContent = cookieType || "Not selected";

    document.getElementById("receipt-texture").textContent = texture || "Not selected";

    document.getElementById("receipt-frosting").textContent = frosting || "Not selected";


    // Create a personality description
    let personality = "";

    if (cookie === "Strawberry") {

        personality = "You're a strawberry lover! You enjoy sweet, fruity treats and aren't afraid to add a little extra sweetness in your life.";

    }

    else if (cookie === "Chocolate Chip") {

        personality = "You're a chocolate lover! You appreciate a comforting classic and believe there's no such thing as too much chocolate.";

    }

    if (texture === "Crispy") {

        personality += " You like a good crunch and prioritize the satisfaction in every bite.";

    }

    else if (texture === "Soft") {

        personality += " You prefer things soft, comforting, and your pastries to melt-in-your-mouth";

    }

    if (frosting === "With Frosting") {

        personality += " You have a sweet tooth and believe more sweetness is always better!";

    }

    else if (frosting === "No Frosting") {

        personality += " You appreciate simplicity and believe a good cookie doesn't need anything extra.";

    }

    document.getElementById("cookie-personality").textContent = personality;

});

function chooseFrosting(frosting) {
    localStorage.setItem("strawberryFrosting", frosting);
    window.location.href = "receipt.html";
}