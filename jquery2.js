
$(document).ready(function () {

    // Guardamos una variable global para el ejemplo de .detach()
    var elementoDetachado;

    /* ===================================================
       1. .before() y .after() (Insertan FUERA del objetivo)
       =================================================== */
    $("#btn-before").on("click", function () {
        // Coloca el nuevo HTML justo ANTES (arriba) de la caja-principal
        $("#caja-externos").before("<div class='bloque-externo'>Añadido CON .before() (Afuera-Arriba)</div>");
    });

    $("#btn-after").on("click", function () {
        // Coloca el nuevo HTML justo DESPUÉS (abajo) de la caja-principal
        $("#caja-externos").after("<div class='bloque-externo'>Añadido CON .after() (Afuera-Abajo)</div>");
    });


    /* ===================================================
       2. .append() y .appendTo() (Insertan DENTRO al final)
       =================================================== */
    // Sintaxis: $(Contenedor).append(Lo que vas a meter)
    $("#btn-append").on("click", function () {
        $("#contenedor-padre").append("<div class='elemento-hijo'>Añadido con .append()</div>");
    });

    // Sintaxis: $(Lo que vas a meter).appendTo(Contenedor)
    // Hace exactamente lo mismo que append, pero se escribe al revés
    $("#btn-appendto").on("click", function () {
        $("<div class='elemento-hijo' style='color:blue;'>Añadido con .appendTo()</div>").appendTo("#contenedor-padre");
    });


    /* ===================================================
       3. .css(), .hasClass() y .empty()
       =================================================== */
    // .css(): Lee o modifica estilos en línea directamente
    $("#btn-css").on("click", function () {
        $("#caja-limpieza").css("background-color", "#ffeaa7");
        // También le agregamos una clase para el siguiente ejemplo
        $("#caja-limpieza").addClass("borde-especial");
    });

    // .hasClass(): Devuelve true o false si el elemento tiene una clase CSS específica
    $("#btn-hasclass").on("click", function () {
        if ($("#caja-limpieza").hasClass("borde-especial")) {
            alert("¡Sí! La caja tiene la clase 'borde-especial'.");
        } else {
            alert("No, la caja aún no tiene esa clase. Usa primero el botón '.css()'.");
        }
    });

    // .empty(): Borra TODO el contenido interno del elemento (hijos, textos, etc.), pero el contenedor sigue existiendo.
    $("#btn-empty").on("click", function () {
        $("#caja-limpieza").empty();
    });


    /* ===================================================
       4. .detach() vs .remove()
       =================================================== */
    // Primero le damos vida al botón naranja para demostrar que tiene código asociado
    $("#btn-probar-clic").on("click", function () {
        alert("💥 ¡El evento del botón naranja funciona perfectamente!");
    });

    // .detach(): Retira el elemento del HTML pero CONSERVA sus eventos en la memoria de jQuery
    $("#btn-detach").on("click", function () {
        elementoDetachado = $("#btn-probar-clic").detach();
        alert("El botón naranja ha sido retirado. Sus configuraciones siguen guardadas en memoria.");
    });

    // Reubicamos el elemento detachado usando .append() en su nuevo hogar
    $("#btn-reubicar").on("click", function () {
        if (elementoDetachado) {
            $("#zona-destino").append(elementoDetachado);
        } else {
            alert("Primero debes presionar el botón de .detach().");
        }
    });

});
