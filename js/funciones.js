const { createApp } = Vue;

createApp({
    data() {
        return {
            titulo: "Pokémon Center API",
            listaPokemon: [],
            buscar: "",
            cargando: true,
            modalVisible: false,
            seleccionado: null,
            mensajeFooter: "Actividad de Frameworks 2024"
        }
    },
    computed: {
        // FILTRO: Filtra la lista según el input del usuario
        pokemonFiltrados() {
            return this.listaPokemon.filter(p => 
                p.name.toLowerCase().includes(this.buscar.toLowerCase())
            );
        },
        // BARRA DE PROGRESO: Calcula el % de items mostrados
        porcentajeCarga() {
            if (this.listaPokemon.length === 0) return 0;
            return Math.round((this.pokemonFiltrados.length / this.listaPokemon.length) * 100);
        },
        // CÁLCULO: Suma las estadísticas base del Pokémon seleccionado
        sumaEstadisticas() {
            if (!this.seleccionado) return 0;
            return this.seleccionado.stats.reduce((acc, item) => acc + item.base_stat, 0);
        },
        // V-HTML: Crea un string con formato HTML
        infoFormateada() {
            if (!this.seleccionado) return "";
            return `
                <p><strong>Altura:</strong> ${this.seleccionado.height / 10} m</p>
                <p><strong>Peso:</strong> ${this.seleccionado.weight / 10} kg</p>
                <p class="text-muted small">ID: #${this.seleccionado.id}</p>
            `;
        }
    },
    methods: {
        async obtenerDatos() {
            try {
                // Obtenemos los primeros 20 para no saturar, pero puedes subir el limit
                const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
                const data = await res.json();
                
                // La PokeAPI requiere un segundo fetch por cada uno para traer detalles (img, stats)
                const promesas = data.results.map(p => fetch(p.url).then(r => r.json()));
                this.listaPokemon = await Promise.all(promesas);
                
                this.cargando = false;
            } catch (error) {
                console.error("Error cargando API", error);
            }
        },
        verDetalle(poke) {
            this.seleccionado = poke;
            this.modalVisible = true;
        },
        cerrarModal() {
            this.modalVisible = false;
        }
    },
    mounted() {
        this.obtenerDatos();
    }
}).mount('#app');