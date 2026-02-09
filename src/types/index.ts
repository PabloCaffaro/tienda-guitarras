export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

export type CartItem = Guitar & {
    quantity: number
}



//Pick agarra los atributos que elija del type Guitar
//export type CartItem = Pick<Guitar, 'id' | 'name'> & {
//    quantity: number
//}
//Omit lo contrario, saca los atributos que no quieras tomar, los otros los toma todos

