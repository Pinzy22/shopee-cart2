import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWishList = [];

console.log("Welcome to your Shopee Cart!");

// criando itens
const item1 = await createItem("Camisa do Flamengo manto 1", 120.99, 1);
const item2 = await createItem("Camisa do Flamengo manto 2", 120.99, 1);
const item3 = await createItem("Boneco cabeçudo do Zico", 99.99, 2);

// adicionando itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);

// removendo item (evita chamadas repetidas desnecessárias)
await cartService.removeItem(myCart, item2);

// exibindo carrinho
await cartService.displaycart(myCart);


// calculando total
await cartService.calculateTotal(myCart);