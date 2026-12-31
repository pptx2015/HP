fetch("/HP/resource/header.html")
        .then((response) => response.text())
        .then((data) => document.getElementById("menu").innerHTML = data);
fetch("/HP/resource/footer.html")
        .then((response) => response.text())
        .then((data) => document.getElementById("footer").innerHTML = data);
fetch("/HP/Blog/resource/header_sub.html")
        .then((response) => response.text())
        .then((data) => document.getElementById("menu_sub").innerHTML += data);