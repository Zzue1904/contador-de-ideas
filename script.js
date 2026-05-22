// ========================
// STORAGE
// ========================

let ideas =
JSON.parse(
localStorage.getItem("ideas")
) || [];

let publicaciones =
JSON.parse(
localStorage.getItem("publicaciones")
) || [];

// ========================
// GUARDAR
// ========================

function guardarTodo(){

localStorage.setItem(
"ideas",
JSON.stringify(ideas)
);

localStorage.setItem(
"publicaciones",
JSON.stringify(publicaciones)
);

}

// ========================
// FORMATO FECHA
// ========================

function fechaHoy(){

return new Date()
.toLocaleDateString();

}

// ========================
// IDEAS RANDOM
// ========================

const ideasTokio = [

"100 vistas de Tokio",

"Cafetería escondida",

"Gachapon raros",

"Comida barata",

"Vida de estudiante",

"Cuánto cuesta vivir en Japón",

"Top tiendas frikis",

"Templos poco conocidos",

"Ranking snacks japoneses",

"Tour por Akihabara",

"Un día trabajando en Tokio",

"Diferencias México y Japón"

];

function ideaAleatoria(){

const random =

ideasTokio[
Math.floor(
Math.random()*ideasTokio.length
)
];

document.getElementById(
"ideaRandom"
).innerText = random;

}

function agregarIdea(){

    const red =
    document.getElementById("redSocial").value;
    
    const cuenta =
    document.getElementById("cuenta").value;
    
    const titulo =
    document.getElementById("tituloIdea").value;
    
    const descripcion =
    document.getElementById("descripcionIdea").value;
    
    const prioridad =
    document.getElementById("prioridad").value;
    
    const estado =
    document.getElementById("estadoIdea").value;
    
    if(!titulo){
    
    alert("Añade un título");
    
    return;
    
    }
    
    ideas.push({
    
    id:Date.now(),
    
    red:red,
    
    cuenta:cuenta,
    
    titulo:titulo,
    
    descripcion:descripcion,
    
    prioridad:prioridad,
    
    estado:estado,
    
    fecha:fechaHoy()
    
    });
    
    guardarTodo();
    
    mostrarIdeas();
    
    }

    function mostrarIdeas(){

        const container =
        document.getElementById(
        "ideasContainer"
        );
        
        if(!container) return;
        
        container.innerHTML = "";
        
        ideas.forEach((idea,index)=>{
        
        const div =
        document.createElement("div");
        
        div.className = "idea-card";
        
        div.innerHTML = `
        
        <div class="idea-title">
        
        ${idea.titulo}
        
        </div>
        
        <p>
        📱 ${idea.red}
        </p>
        
        <p>
        🎯 ${idea.cuenta}
        </p>
        
        <p class="idea-priority">
        ⭐ ${idea.prioridad}
        </p>
        
        <p class="idea-status">
        ✨ ${idea.estado}
        </p>
        
        <p>
        ${idea.descripcion}
        </p>
        
        <button
        class="delete-btn"
        onclick="eliminarIdea(${index})">
        
        Eliminar
        
        </button>
        
        `;
        
        container.appendChild(div);
        
        });
        
        }
        
        function eliminarIdea(index){
        
        ideas.splice(index,1);
        
        guardarTodo();
        
        mostrarIdeas();
        
        }

        function agregarPost(){

            const fecha =
            document.getElementById("fechaPost").value;
            
            const hora =
            document.getElementById("horaPost").value;
            
            const cuenta =
            document.getElementById("cuentaPost").value;
            
            const red =
            document.getElementById("redPost").value;
            
            const descripcion =
            document.getElementById("descripcionPost").value;
            
            publicaciones.push({
            
            fecha,
            hora,
            cuenta,
            red,
            descripcion
            
            });
            
            guardarTodo();
            
            mostrarCalendario();
            
            }

            function mostrarCalendario(){

                const container =
                document.getElementById(
                "calendarContainer"
                );
                
                if(!container) return;
                
                container.innerHTML = "";
                
                publicaciones.forEach((post,index)=>{
                
                const div =
                document.createElement("div");
                
                div.className = "idea-card";
                
                div.innerHTML = `
                
                <h3>${post.descripcion}</h3>
                
                <p>
                📅 ${post.fecha}
                </p>
                
                <p>
                🕒 ${post.hora}
                </p>
                
                <p>
                📱 ${post.red}
                </p>
                
                <p>
                🎯 ${post.cuenta}
                </p>
                
                <button
                class="delete-btn"
                onclick="eliminarPost(${index})">
                
                Eliminar
                
                </button>
                
                `;
                
                container.appendChild(div);
                
                });
                
                }
                
                function eliminarPost(index){
                
                publicaciones.splice(index,1);
                
                guardarTodo();
                
                mostrarCalendario();
                
                }
                function cargarDashboard(){

                    if(
                    !document.getElementById("totalIdeas")
                    ) return;
                    
                    document.getElementById(
                    "totalIdeas"
                    ).innerText =
                    "Ideas pendientes: " + ideas.length;
                    
                    document.getElementById(
                    "totalPosts"
                    ).innerText =
                    "Publicaciones programadas: "
                    + publicaciones.length;
                    
                    if(publicaciones.length > 0){
                    
                    const proxima =
                    publicaciones[0];
                    
                    document.getElementById(
                    "nextPost"
                    ).innerText =
                    proxima.fecha +
                    " - " +
                    proxima.descripcion;
                    
                    }
                    
                    actualizarCuenta(
                    "Personal",
                    "personal"
                    );
                    
                    actualizarCuenta(
                    "Blogs",
                    "blogs"
                    );
                    
                    actualizarCuenta(
                    "Escritos",
                    "escritos"
                    );
                    
                    actualizarCuenta(
                    "YouTube",
                    "youtube"
                    );
                    
                    }
                    function actualizarCuenta(
                        nombre,
                        prefijo
                        ){
                        
                        const lista =
                        
                        publicaciones.filter(
                        p => p.cuenta === nombre
                        );
                        
                        if(lista.length === 0){
                        
                        document.getElementById(
                        prefijo+"Last"
                        ).innerText =
                        "Última publicación: -";
                        
                        document.getElementById(
                        prefijo+"Next"
                        ).innerText =
                        "Próxima publicación: -";
                        
                        document.getElementById(
                        prefijo+"Status"
                        ).innerText =
                        "⚪ Sin datos";
                        
                        return;
                        
                        }
                        
                        const ultima =
                        lista[lista.length-1];
                        
                        document.getElementById(
                        prefijo+"Last"
                        ).innerText =
                        "Última publicación: "
                        + ultima.fecha;
                        
                        document.getElementById(
                        prefijo+"Next"
                        ).innerText =
                        "Próxima publicación: "
                        + ultima.fecha;
                        
                        document.getElementById(
                        prefijo+"Status"
                        ).innerText =
                        "🟢 Activa";
                        
                        }
                        function cargarStats(){

                            if(
                            !document.getElementById(
                            "statsIdeas"
                            )
                            ) return;
                            
                            document.getElementById(
                            "statsIdeas"
                            ).innerText =
                            ideas.length;
                            
                            const publicadas =
                            
                            ideas.filter(
                            i => i.estado === "Publicado"
                            );
                            
                            document.getElementById(
                            "statsPublicadas"
                            ).innerText =
                            publicadas.length;
                            
                            const cuentas = {};
                            
                            ideas.forEach(idea=>{
                            
                            if(!cuentas[idea.cuenta]){
                            
                            cuentas[idea.cuenta]=0;
                            
                            }
                            
                            cuentas[idea.cuenta]++;
                            
                            });
                            
                            let topCuenta = "-";
                            let max = 0;
                            
                            for(let cuenta in cuentas){
                            
                            if(cuentas[cuenta] > max){
                            
                            max = cuentas[cuenta];
                            topCuenta = cuenta;
                            
                            }
                            
                            }
                            
                            document.getElementById(
                            "statsCuenta"
                            ).innerText =
                            topCuenta;
                            
                            if(publicaciones.length > 0){
                            
                            document.getElementById(
                            "statsProxima"
                            ).innerText =
                            publicaciones[0].fecha;
                            
                            }
                            
                            document.getElementById(
                            "statsRacha"
                            ).innerText =
                            publicadas.length +
                            " publicaciones";
                            
                            }
                            mostrarIdeas();

mostrarCalendario();

cargarDashboard();

cargarStats();