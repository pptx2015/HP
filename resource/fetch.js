fetch("/HP/resource/header.html")
        .then((response) => response.text())
        .then((data) =>document.getElementById("menu").innerHTML = data)
fetch("/HP/resource/footer.html")
        .then((response) => response.text())
        .then((data) => document.getElementById("footer").innerHTML = data);

console.info("H/F Load done")
document.title += "｜ノブ"
console.info("Title rewrited")
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-WGLFVT8EKD');

console.info("Analysis done")