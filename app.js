class Node {
    constructor(value) {
        this.left = null;//izquierda
        this.right = null;//derecha
        this.value = value;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
        this.length = 0;
    }
    insert(value) {
        const newNode = new Node(value)
        this.length++;
        if (this.root == null) {
            this.root = newNode;
        } else {
            let currentNode = this.root;
            while (true) {
                if (value < currentNode.value) {
                    if (!currentNode.left) {
                        currentNode.left = newNode;
                        return this;
                    }
                    currentNode = currentNode.left;
                } else {
                    if (!currentNode.right) {
                        currentNode.right = newNode;
                        return this;
                    }
                    currentNode = currentNode.right
                }
            }
        }
    }
    search(value) {
        let actual = this.root;
        let valor = value
        while (true) {
            if (actual != null) {
                if (valor == actual.value) {
                    return actual;
                } else {
                    if (valor < actual.value) {
                        actual = actual.left;
                    } else {
                        actual = actual.right;
                    }
                }
            } else {
                return undefined;
            }
        }
    }
    pintar(nodo) {
        let html = ''
        if (nodo == null) {
            return '';
        }
        html += `<li>`
        html += `<span class='nodo' data-value='${nodo.value}'>${nodo.value}</span>`

        if (nodo.left != null || nodo.right != null) {
            html += `<ul>`
            html += this.pintar(nodo.left)
            html += this.pintar(nodo.right)
            html += `</ul>`
        }
        html += `</li>`

        return html;
    }
    inOrder(nodo) {
        if (nodo == null) {
            return;
        }
        this.inOrder(nodo.left)
        recorrido.push(nodo.value)
        this.inOrder(nodo.right)
    }
    limpiar() {
        for (let i = 0; i < ingresados.length; i++) {
            let nodo = document.querySelector(`span[data-value='${ingresados[i]}']`)
            nodo.classList.remove('bg-danger')
        }
        ingresados = []
    }
}

const arbol = new BinarySearchTree()
let recorrido = []
let ingresados = []

let btnAgregarNodo = document.querySelector('#btnAgregar')
let valorNodo = document.querySelector('#valorNodo')
let contenedorArbol = document.querySelector('#arbol')
let btnInOrder = document.querySelector('#btnInOrden')
let salida = document.querySelector('#salida')
let btnBuscar = document.querySelector('#btnBuscar')
let inputBuscar = document.querySelector('#inputBuscar')
let btnLimpiar = document.querySelector('#limpiar')

btnAgregarNodo.addEventListener('click', (event) => {
    if (valorNodo.value == '') {
        alert('No ingresaste un numero')
    } else {
        let valor = Number(valorNodo.value)
        arbol.insert(valor)
        valorNodo.value = ''
        contenedorArbol.innerHTML = arbol.pintar(arbol.root)
        if (ingresados.length > 0) {
            for (let i = 0; i < ingresados.length; i++) {
                pintarBusqueda(ingresados[i], false)
            }
        }
    }
})

const esperarunSegundo = () => new Promise(resolve => setTimeout(resolve, 1000))

btnInOrder.addEventListener('click', async (event) => {
    recorrido = []
    arbol.limpiar()
    arbol.inOrder(arbol.root)
    if (recorrido.length > 0) {
        let html = ``
        for (let i = 0; i < recorrido.length; i++) {
            if (i == recorrido.length - 1) {
                html += ` ${recorrido[i]}`
            } else {
                html += ` ${recorrido[i]} -->`
            }
            mostrar(recorrido[i])

            await esperarunSegundo()
            limpiarColor(recorrido[i])
        }
        salida.textContent = html
    }
})

btnBuscar.addEventListener('click', (event) => {
    pintarBusqueda(inputBuscar.value, true)
})

btnLimpiar.addEventListener('click', (event) => {
    arbol.limpiar()
})

const mostrar = (valor) => {
    let nodo = document.querySelector(`span[data-value='${valor}']`)
    nodo.classList.add('bg-warning')
}

const limpiarColor = (valor) => {
    let nodo = document.querySelector(`span[data-value='${valor}']`)
    nodo.classList.remove('bg-warning')
}

const pintarBusqueda = (valorBuscar, Agregar) => {
    let bandera = Agregar
    if (valorBuscar == '') {
        alert('No ingresaste nada para buscar')
    } else {
        let valorNodo = arbol.search(valorBuscar)
        inputBuscar.value = ''
        if (valorNodo != undefined) {
            if (Agregar != false) {
                ingresados.push(valorNodo.value)
            }
            let nodo = document.querySelector(`span[data-value='${valorNodo.value}']`)
            nodo.classList.add('bg-danger')
        } else {
            alert('No existe el nodo')
        }
    }
}