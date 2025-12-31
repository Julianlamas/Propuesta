document.addEventListener("DOMContentLoaded", () => {

  window.mostrar = function (id) {
    document.querySelectorAll(".seccion").forEach(sec => {
        sec.classList.remove("activa");
    });

    const seccion = document.getElementById(id);
    if (seccion) {
        seccion.classList.add("activa");

        // desplazamiento suave
        setTimeout(() => {
            seccion.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }
};


    // ---------- MENSAJES EMOCIONALES ----------
    const mensajes = {
    feliz: [
        "Me gusta verte así, liviana, con esa calma que te queda tan bien. como si todo estuviera, por fin, en su lugar.",
"Cuando estás bien se nota en todo, en cómo hablás, en cómo mirás, en la forma en que el mundo parece acomodarse un poquito mejor.",
"Hay algo lindo en verte tranquila, como si el día se ordenara solo alrededor tuyo.",
"Me gusta cuando estás así, no porque todo sea perfecto, sino porque vos estás en paz con vos.",
"Se nota cuando estás bien, no porque lo digas, sino porque lo transmitís sin darte cuenta.",
"Hay días en los que simplemente estás… y eso alcanza para que todo sea más liviano.",
"Cuando te sentís bien, el tiempo va distinto, como si no apurara nada, como si supiera que está donde tiene que estar.",
"Verte tranquila me da una sensación rara,como de hogar, como de “así está bien”.",
"No necesitás hacer nada especial, cuando estás bien ya sos suficiente.",
"Hay una calma en vos que contagia, una forma de estar que acomoda todo alrededor.",
"Me gusta cuando te reís sin pensarlo, cuando no estás cuidando nada, solo siendo.",
"Cuando estás bien, el mundo no grita, susurra.",
"Hay días en los que simplemente brillás, sin buscarlo, sin forzarlo.",
"Verte bien es como tomar aire después de mucho ruido.",
"No hace falta que pase nada extraordinario, con que estés así, alcanza.",
"Tu tranquilidad tiene algo que ordena, como si dijera: “todo está bien por ahora”.",
"Cuando estás bien, hasta el silencio se siente cómodo.",
"Hay una versión tuya que aparece cuando estás en paz y es imposible no querer quedarse ahí un rato.",
"Me gusta verte disfrutar sin pensar tanto, solo estando presente.",
"Si pudiera guardar un momento, sería este: vos bien, tranquila, siendo vos.",
"Cuando estás bien, el mundo parece entender su lugar. No porque todo sea perfecto, sino porque vos lo mirás con esa paz que acomoda lo roto.Yo te miro así, sin decir nada,como quien sabe que hay momentos que no se tocan porque ya son hermosos por sí solos.",
"Hay días en los que no necesito decirte nada,porque tu sonrisa ya me cuenta todo. Me basta verte tranquila,sabiendo que hoy la vida no pesa,que hoy simplemente estás… y eso, para mí, ya es un regalo.",
"Cuando estás bien, el tiempo no corre, camina despacio. Se sienta a mirarte, como si también quisiera aprender de tu calma. Y yo, desde acá, agradezco poder ser testigo.",
"Me gusta cuando estás así, sin dudas, sin tormentas, cuando tu energía se siente liviana y el mundo parece un lugar amable otra vez.",
"Hay una versión tuya que aparece cuando estás en paz,una que no pide nada, una que simplemente existe… y alcanza para iluminarlo todo.",
"No sé si lo notás, pero cuando estás bien, hasta el silencio te sonríe.",
"Tu calma no hace ruido, pero se siente fuerte. Es de esas presencias que no empujan, solo acompañan.",
"A veces pienso que tu bienestar es una forma de arte, una manera suave de decirle al mundo “hoy estoy bien, y eso basta”.",
"Cuando estás en paz,todo parece encontrar su ritmo, como si la vida respirara con vos.",
"Me gusta cuando estás bien porque no necesitás nada, y aun así, lo llenás todo.",
"Hay algo muy hermoso en verte disfrutar sin prisa, como si el tiempo entendiera que no hace falta correr.",
"Tu tranquilidad no grita, no se impone, simplemente existe… y eso la vuelve preciosa.",
"Cuando estás bien,hasta lo cotidiano se vuelve especial, como si cada gesto tuviera luz propia.",
"No sé explicarlo del todo, pero hay algo en tu calma que hace que el mundo se sienta más amable.",
"Verte bien es como ver el cielo despejarse, sin anuncios,sin promesas,solo claridad.",
"Me gusta cuando te permitís estar bien,sin culpa, sin pensar demasiado, solo siendo vos.",
"Hay días en los que tu bienestar se siente cerca,como una canción suave que acompaña sin invadir.",
"Cuando estás tranquila,todo parece encontrar su lugar, incluso lo que antes no lo tenía.",
"Tu calma tiene algo que abraza, algo que no se explica pero se siente.",
"Y si hoy estás bien,solo quería decirte esto: qué lindo es verte así,tan vos, tan en paz, tan real."
    ],
    triste: [
        "Si hoy te sentís triste, no quiero que intentes ser fuerte.Quiero que sepas que conmigo no tenés que demostrar nada.Podés bajar la guardia, dejar caer el peso, yo me quedo acá, sosteniendo el silencio si hace falta.",
"Si hoy el mundo te queda grande, no intentes enfrentarlo sola. Dejá que me siente al lado tuyo, aunque no diga nada, aunque solo esté para que no duela tanto.",
"No necesito entender todo lo que te pasa para querer estar. A veces alcanza con saber que estás triste y que no merecés atravesarlo sola.",
"Si hoy sentís que te falta aire, yo me quedo quieto para no apurarte. Respirá despacio, yo te acompaño en cada intento.",
"No tenés que explicarme nada. Tu silencio también habla, y yo aprendo a escucharlo sin pedir más.",
"Si hoy no podés con el mundo,dejaló un rato en mis manos.No para resolverlo,solo para que descanses.",
"Hay días en los que todo pesa más, y está bien que hoy sea uno de esos. No te juzgo, no te apuro,me quedo acá, firme.",
"Si te sentís rota, no te escondas.Las partes frágiles también merecen cuidado,y yo no me voy por verlas.",
"No necesito que estés bien para quererte cerca.También te quiero cuando dudás,cuando te cansás,cuando te cuesta.",
"Si hoy el pecho te aprieta,dejá que el mío sea un lugar donde descansar un rato.",
"No te apures a sanar.No todo se arregla rápido,y está bien así.",
"A veces no hace falta decir nada,solo saber que alguien se queda,aunque el día esté gris.",
"Si te sentís perdida,no intentes encontrarte sola.Podemos caminar despacio, juntos.",
"No tenés que ser fuerte hoy.Hoy podés ser humana,y yo me quedo igual.",
"Cuando el mundo te pese,apoyate un poco en mí.No te prometo soluciones,pero sí presencia.",
"Si te invade el cansancio,dejame ser ese lugar donde podés bajar los hombros.No estás fallando por sentirte así.Estás viviendo,y eso a veces duele.",
"Si hoy te cuesta sonreír,no pasa nada.Yo sonrío por los dos hasta que puedas.",
"No quiero que te escondas cuando estés triste.Quiero que sepas que incluso así,seguís siendo valiosa, hermosa, real.",
"Y si esta noche pesa,si el silencio se vuelve grande,acordate de esto:no estás sola,yo estoy acá,sin apuro,sin condiciones.",
"Si hoy estás triste, no te voy a pedir que sonrías.Solo quiero que sepas que estoy acá,aunque no sepa exactamente cómo ayudarte.",
"No tenés que estar bien para que me quede.yo me quedo igual, incluso cuando vos dudás de todo.",
"A veces no hace falta entender lo que te pasa,solo acompañarte mientras pasa.",
"Si hoy sentís que todo pesa un poco más,dejo mis cosas de lado y me quedo con vos.",
"No vengo a arreglarte,vengo a sentarme cerca por si el día se vuelve largo.",
"Cuando estás triste, no te veo menos,te veo más humana, más real, más vos.",
"No hace falta que me expliques nada,tu silencio también me habla.",
"Si hoy el mundo se te cae encima,yo puedo ser un lugar donde apoyar la cabeza.",
"No estás fallando por sentirte así,estás viviendo, y eso a veces duele.",
"Si no tenés fuerzas,yo camino despacio con vos,no hay apuro.",
"No quiero que te esfuerces por estar bien,solo quiero que no te sientas sola en el intento.",
"A veces lo único que uno necesitaes que alguien se quede sin hacer preguntas.",
"Si hoy no podés con todo,dejá que yo cargue un poquito.",
"No estás rota,estás cansada,y eso también merece cuidado.",
"Cuando te veo así,no quiero cambiarte,quiero acompañarte.",
"No te apures en salir de la tristeza,todo llega cuando tiene que llegar.",
"Si hoy no tenés palabras,yo me quedo en silencio con vos.",
"No tenés que demostrar nada,ni siquiera fuerza.",
"Estoy acá, incluso cuando no sabés qué decir,incluso cuando dudás de todo.",
"Y si esta noche se siente pesada,recordá que no estás sola,yo sigo acá, sin irme."
    ],
    enojada: [
    "A veces no hace falta hacer nada grande para estar bien. A veces alcanza con recordar que no todo depende de vos y que no tenés que poder con todo siempre.",
"No estás mal por sentirte cansada,ni por tener días en los que cuesta un poco más.Eso también es parte de estar viva, y no te hace menos fuerte, te hace humana.",
        "No tenés que demostrar nada hoy. No tenés que ser productiva, perfecta ni constante. Solo estar, respirar, y darte permiso para ir más despacio",
        "Si hoy el mundo pesa, está bien apoyarlo un rato en el piso. No todo se resuelve de una vez,pero todo se vuelve más liviano cuando no te apurás.",
        "A veces la cabeza se llena de ruido y el corazón se queda en silencio. En esos momentos, no te pelees con vos misma: acompañate, como acompañarías a alguien que querés.",
        "No estás fallando por sentirte así. Estás atravesando cosas, y eso también es avanzar.",
        "Y aunque ahora no lo parezca, todo lo que sos —incluso lo que hoy te cuesta también tiene su valor.",
        "No tenés que demostrar nada. No tenés que ser fuerte todo el tiempo. Con que seas vos, alcanza.",
        "Y si hoy el día no fue bueno, mañana será otro intento,y eso ya es suficiente.",
        "No vengo a pedirte nada ni a que estés bien ya. Solo quería que sepas que, incluso así, sigo acá. Sin apuro, sin reclamos.",
"No tenés que explicarme nada ahora. A veces el silencio también es una forma de hablar y yo puedo escucharlo.",
"Si hoy el mundo pesa más de lo normal, no pasa nada. No todo se soluciona rápido, y no todo tiene que estar bien para seguir.",
"No estoy acá para corregirte,estoy para acompañarte,aunque sea en silencio.",
"Si hoy no tenés ganas de hablar, está bien. Yo sigo acá, del mismo lado que vos.",
"No te escribo para que cambies cómo te sentís, solo para que no te sientas sola en eso.",
"A veces lo único que uno necesita es que alguien no se vaya cuando las cosas se ponen difíciles.",
"No te apures a estar bien. Lo que sentís también merece su tiempo.",
"No hay nada que tengas que demostrarme. Así como estás, ya está bien.",
"Si hoy el día pesa, apoyalo un rato acá. No tenés que cargar con todo sola.",
"No estoy esperando que digas algo perfecto, solo que sepas que estoy.",
"No vine a arreglarte, vine a acompañarte mientras te acomodás.",
"A veces estar en silencio juntos es más que mil palabras.",
"No te alejes de vos misma por intentar estar bien. Todo llega a su ritmo.",
"No pasa nada si hoy no podés con todo. Mañana será otro día, y yo sigo acá.",
"No te apures en entenderlo todo ahora. Algunas cosas se acomodan solas.",
"No hace falta que sonrías. Con que respires, alcanza.",
"No estás fallando por sentirte así. Estás siendo humana.",
"Si hoy el mundo se siente pesado, apoyate un rato. No tenés que sostenerlo sola.",
"No importa cuánto dure este momento, yo no me voy por eso."
    ]
    };

    window.mostrarMensaje = function (estado) {
        const lista = mensajes[estado];
        const random = Math.floor(Math.random() * lista.length);
        document.getElementById("mensaje").innerText = lista[random];
    };

    // ---------- MENSAJE DE BIENVENIDA ----------
    const mensajesInicio = [
        "Hola amor ❤️",
        "Me alegra mucho que estés acá",
        "Esto lo hice pensando en vos",
        "Bienvenida, hermosa ✨"
    ];

    const saludo = document.getElementById("saludo");
    if (saludo) {
        saludo.textContent = mensajesInicio[Math.floor(Math.random() * mensajesInicio.length)];
    }

 const botonInicio = document.getElementById("botonInicio");
    const musica = document.getElementById("musica");

    botonInicio.addEventListener("click", () => {
        musica.volume = 0.4;
        musica.play();

        botonInicio.style.display = "none";

        document.querySelectorAll(".seccion").forEach(sec => {
            sec.classList.remove("activa");
        });

        const historia = document.getElementById("historia");
        historia.classList.add("activa");

        setTimeout(() => {
            historia.scrollIntoView({ behavior: "smooth" });
        }, 200);
        
    });
});

function iniciarRelacion() {
    const ahora = new Date();
    localStorage.setItem("inicioRelacion", ahora);
    alert("💖 Nuestro tiempo empezó a contar");
}

function actualizarContador() {
    const inicio = localStorage.getItem("inicioRelacion");
    if (!inicio) return;

    const inicioFecha = new Date(inicio);
    const ahora = new Date();

    const diferencia = ahora - inicioFecha;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("tiempo-juntos").textContent =
        `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos 💞`;
}

setInterval(actualizarContador, 1000);

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    // Mostrar loader mínimo 2.5 segundos
    setTimeout(() => {
        loader.classList.add("oculto");
    }, 2500);
});
