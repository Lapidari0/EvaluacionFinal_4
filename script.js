class AdministradorUsuarios {

    constructor() {

        this.usuarios = [];

        const xhr = new XMLHttpRequest();

        xhr.open("GET", "https://jsonplaceholder.typicode.com/users");

        xhr.onload = () => {

            this.usuarios = JSON.parse(xhr.responseText);

            console.log(this.usuarios);

        };

        xhr.send();

    }

    listarNombres() {

        for (let i = 0; i < this.usuarios.length; i++) {

            console.log(this.usuarios[i].name);

        }

    }

    buscarUsuario() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        for (let i = 0; i < this.usuarios.length; i++) {

            if (this.usuarios[i].name === nombre) {

                console.log("Username:", this.usuarios[i].username);

                console.log("Correo:", this.usuarios[i].email);

                break;

            }

        }

    }

    mostrarDireccion() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        for (let i = 0; i < this.usuarios.length; i++) {

            if (this.usuarios[i].name === nombre) {

                console.log("calle:", this.usuarios[i].address.street);

                console.log("suite", this.usuarios[i].address.suite);

                console.log("ciudad:", this.usuarios[i].address.city);

                console.log("Código postal:", this.usuarios[i].address.zipcode);

                console.log("lat:", this.usuarios[i].address.geo.lat);

                console.log("lng:", this.usuarios[i].address.geo.lng);

                break;

            }

        }

    }

    mostrarInformacionAvanzada() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        for (let i = 0; i < this.usuarios.length; i++) {

            if (this.usuarios[i].name === nombre) {

                console.log("Teléfono:", this.usuarios[i].phone);

                console.log("Sitio web:", this.usuarios[i].website);

                console.log("Empresa:", this.usuarios[i].company.name);

                console.log("CatchPhrase:", this.usuarios[i].company.catchPhrase);

                console.log("BS:", this.usuarios[i].company.bs);

                break;


            }

        }

    }

    listarCompanias() {

        for (let i = 0; i < this.usuarios.length; i++) {

            console.log("Empresa:", this.usuarios[i].company.name);

            console.log("CatchPhrase:", this.usuarios[i].company.catchPhrase);

        }

    }

    ordenarNombres() {

        this.usuarios.sort(function (a, b) {

            return a.name.localeCompare(b.name);

        });

        for (let i = 0; i < this.usuarios.length; i++) {

            console.log(this.usuarios[i].name);

        }

    }

}

const admin = new AdministradorUsuarios();

document.getElementById("btnListar").addEventListener("click", function () {

    admin.listarNombres();

});

document.getElementById("btnBuscar").addEventListener("click", function () {

    admin.buscarUsuario();

});

document.getElementById("btnDireccion").addEventListener("click", function () {

    admin.mostrarDireccion();

});


document.getElementById("btnInformacion").addEventListener("click", function () {

    admin.mostrarInformacionAvanzada();

});
document.getElementById("btnCompanias").addEventListener("click", function () {

    admin.listarCompanias();

});
document.getElementById("btnOrdenar").addEventListener("click", function () {

    admin.ordenarNombres();

});
