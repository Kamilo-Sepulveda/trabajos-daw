/* En estas lineas de código se usan para que la barra lateral se despliege y repliege */
const main = document.getElementById("main");
const mySidebar = document.getElementById("mySidebar");
const openNav = document.getElementById("openNav");

/* Esta función sirve para abrir la barra lateral */
function abrir_SB() {
main.style.marginLeft = "25%";
mySidebar.style.width = "15%";
mySidebar.style.display = "block";
openNav.style.display = 'none';
}

/* Esta función sirve para cerrar la barra lateral */
function cerrar_SB() {
main.style.marginLeft = "0%";
mySidebar.style.display = "none";
openNav.style.display = "inline-block";
}


