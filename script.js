
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        document.getElementById("loginMessage").innerHTML =
            "Please enter username and password";
    } else {
        document.getElementById("loginMessage").innerHTML =
            "Login successful! Welcome " + username;
    }
}

function showBuses() {
    document.getElementById("buses").scrollIntoView({
        behavior: "smooth"
    });
}

function searchBus() {
    let search = document.getElementById("search").value.toLowerCase();
    let buses = document.getElementsByClassName("bus");

    for (let i = 0; i < buses.length; i++) {
        let busName = buses[i].getElementsByTagName("h3")[0]
            .innerText.toLowerCase();

        if (busName.includes(search)) {
            buses[i].style.display = "block";
        } else {
            buses[i].style.display = "none";
        }
    }
}

function trackBus() {
    let bus = document.getElementById("busSelect").value;

    let routes = {
        "101": "Tambaram, Chennai",
        "102": "Chromepet, Chennai",
        "103": "Pallavaram, Chennai"
    };

    let place = routes[bus];

    document.getElementById("location").innerHTML =
        "Bus " + bus + " Location: " + place;

    document.getElementById("map").src =
        "https://maps.google.com/maps?q=" +
        encodeURIComponent(place) + "&output=embed";
}
