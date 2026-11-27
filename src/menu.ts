export const WHATSAPP_URL = 'https://wa.me/5596982787576'
export const WHATSAPP_LABEL = '(96) 98278-7576'
export const INSTAGRAM_URL = 'https://www.instagram.com/vielaburger_'
export const MAPS_URL = 'https://maps.app.goo.gl/ADnTJrVufX12ZXx6'

export type MenuItem = {
  name: string
  desc: string
  price: string
}

export const BURGERS: MenuItem[] = [
  { name: 'Hamburger c/ Salada', desc: 'Escolha um queijo: mussarela, cheddar ou provolone.', price: 'R$ 25,00' },
  { name: 'Vielinha', desc: 'Pão com gergelim, burger 160g, mussarela e maionese verde.', price: 'R$ 28,00' },
  { name: 'Salada Burger', desc: 'Pão brioche, burger 160g, duas mussarelas, alface, tomate, cebola roxa, abacaxi e maionese verde.', price: 'R$ 30,00' },
  { name: 'Vielinha Bacon', desc: 'Pão com gergelim, burger 160g, bacon, duas mussarelas e maionese verde.', price: 'R$ 31,00' },
  { name: 'Burger Cream', desc: 'Pão brioche, burger 160g, cream cheese, maionese baconese picante e três anéis de cebola empanada.', price: 'R$ 32,50' },
  { name: 'Cheddar Bacon', desc: 'Pão com gergelim, burger 160g, bacon, dois cheddars, alface, tomate, cebola roxa, mostarda e baconese picante.', price: 'R$ 33,00' },
  { name: 'Cremoso', desc: 'Pão com gergelim, burger 160g, bacon, cheddar cremoso, alface, tomate cereja, cebola roxa, baconese picante e maionese verde.', price: 'R$ 33,00' },
  { name: 'Larica', desc: 'Pão francês, burger 160g, queijo fresco, geleia de abacaxi com pimenta, alface, cebola roxa e baconese picante.', price: 'R$ 34,00' },
  { name: 'Egge Bacon', desc: 'Pão com gergelim, burger 160g, duas mussarelas, ovo, bacon, alface e tomate com maionese verde.', price: 'R$ 35,00' },
  { name: 'Francês', desc: 'Pão francês redondo, burger 160g, bacon, dois cheddars, cream cheese, cebola roxa e baconese picante.', price: 'R$ 35,00' },
  { name: 'By Neto', desc: 'Pão brioche amanteigado, burger 160g, dois bacons, molho especial agridoce picante, tomate cereja, alface americana, maionese verde e baconese.', price: 'R$ 36,00' },
  { name: 'Vilão', desc: 'Pão brioche, burger 160g, bacon, duas mussarelas, cream cheese, provolone, alface, tomate, cebola roxa e maionese verde.', price: 'R$ 38,00' },
  { name: 'Viela', desc: 'Pão com gergelim, burger 160g, dois cheddars, duas mussarelas, cream cheese, bacon, geleia de abacaxi com pimenta, cebola roxa e baconese picante.', price: 'R$ 39,00' },
]

export const DUPLOS: MenuItem[] = [
  { name: 'Duplo Vielinha Bacon', desc: 'Pão com gergelim, dois burgers de 160g, duas mussarelas, bacon e maionese verde.', price: 'R$ 47,00' },
  { name: 'Duplo Larica', desc: 'Pão francês redondo, dois burgers de 160g, queijo fresco na brasa, geleia de abacaxi com pimenta, alface, cebola roxa e baconese picante.', price: 'R$ 50,00' },
  { name: 'Duplo Francês', desc: 'Pão francês redondo, dois burgers de 160g, bacon, dois cheddars em fatia, cream cheese, cebola roxa e baconese picante.', price: 'R$ 51,00' },
  { name: 'Duplo Egge', desc: 'Pão com gergelim, dois burgers de 160g, duas mussarelas, ovo, bacon, alface e tomate com maionese verde.', price: 'R$ 51,00' },
  { name: 'Duplo By Neto', desc: 'Pão brioche amanteigado, dois burgers de 160g, dois bacons, molho especial agridoce picante, tomate cereja, alface americana, maionese verde e baconese.', price: 'R$ 52,00' },
  { name: 'Duplo Vilão', desc: 'Pão brioche, dois burgers de 160g, bacon, duas mussarelas, cream cheese, dois provolones, alface, tomate, cebola roxa e maionese verde.', price: 'R$ 54,00' },
  { name: 'Duplo Viela', desc: 'Pão com gergelim, dois burgers de 160g, dois cheddars, duas mussarelas, cream cheese, bacon, geleia de abacaxi com pimenta e baconese picante.', price: 'R$ 55,00' },
]

export const CHICKEN: MenuItem[] = [
  { name: 'Salada Chicken', desc: 'Pão com gergelim, frango empanado, mussarela, alface, tomate, cebola roxa e maionese verde.', price: 'R$ 26,00' },
  { name: 'Onion Chicken', desc: 'Pão com gergelim, frango empanado, três anéis de cebola empanada, cream cheese, barbecue, alface, tomate e maionese verde.', price: 'R$ 28,00' },
  { name: 'Chicken Bacon', desc: 'Pão com gergelim, frango empanado, mussarela, bacon, alface, tomate e baconese picante.', price: 'R$ 29,00' },
]

export const ADICIONAIS: { name: string; price: string }[] = [
  { name: 'Burger 160g', price: 'R$ 16,00' },
  { name: 'Frango empanado', price: 'R$ 10,00' },
  { name: 'Cheddar em fatia', price: 'R$ 2,00' },
  { name: 'Mussarela', price: 'R$ 2,00' },
  { name: 'Provolone', price: 'R$ 2,00' },
  { name: 'Cream cheese', price: 'R$ 4,00' },
  { name: 'Queijo fresco', price: 'R$ 5,00' },
  { name: 'Bacon em fatia', price: 'R$ 4,00' },
  { name: 'Cebola empanada, 3 unidades', price: 'R$ 4,00' },
  { name: 'Ovo', price: 'R$ 2,50' },
  { name: 'Geleia de abacaxi 50g', price: 'R$ 3,50' },
  { name: 'Baconese picante', price: 'R$ 2,00' },
  { name: 'Maionese verde de ervas', price: 'R$ 2,00' },
  { name: 'Geleia de abacaxi, pote 300g', price: 'R$ 17,00' },
]

export const BATATAS: MenuItem[] = [
  { name: 'Batata Simples 200g', desc: 'Batata frita crocante.', price: 'R$ 15,00' },
  { name: 'Batata Especial 200g', desc: 'Cheddar e bacon.', price: 'R$ 20,00' },
  { name: 'Batata Simples 500g', desc: 'Para dividir ou não.', price: 'R$ 25,00' },
  { name: 'Batata Especial 500g', desc: 'Cheddar e bacon.', price: 'R$ 32,50' },
]

export const BEBIDAS: { name: string; price: string }[] = [
  { name: 'Água tônica', price: 'R$ 6,50' },
  { name: 'Água sem gás', price: 'R$ 3,00' },
  { name: 'Água com gás', price: 'R$ 4,00' },
  { name: 'Refri lata 350ml', price: 'R$ 6,50' },
  { name: 'Coca KS', price: 'R$ 5,50' },
  { name: 'Refri 600ml', price: 'R$ 8,50' },
  { name: 'Guaraná 1 litro', price: 'R$ 10,00' },
  { name: 'Coca 1 litro', price: 'R$ 12,00' },
  { name: 'H2O', price: 'R$ 8,00' },
  { name: 'Suco de caixinha', price: 'R$ 4,00' },
  { name: 'Amstel', price: 'R$ 10,00' },
  { name: 'Heineken', price: 'R$ 12,00' },
  { name: 'Sol', price: 'R$ 10,00' },
  { name: 'Sol Zero', price: 'R$ 10,00' },
  { name: 'Stella P. Gold', price: 'R$ 12,00' },
  { name: 'Stella', price: 'R$ 10,00' },
  { name: 'Spaten', price: 'R$ 10,00' },
  { name: 'Original', price: 'R$ 8,00' },
  { name: 'Smirnoff', price: 'R$ 12,00' },
]

export const SUCOS: { name: string; suco: string; creme: string }[] = [
  { name: 'Abacaxi', suco: 'R$ 10,00', creme: 'R$ 13,00' },
  { name: 'Acerola', suco: 'R$ 10,00', creme: 'R$ 13,00' },
  { name: 'Caju', suco: 'R$ 10,00', creme: 'R$ 13,00' },
  { name: 'Cupuaçu', suco: 'R$ 12,00', creme: 'R$ 15,00' },
  { name: 'Maracujá', suco: 'R$ 12,00', creme: 'R$ 15,00' },
  { name: 'Morango', suco: 'R$ 12,00', creme: 'R$ 15,00' },
  { name: 'Tamarindo', suco: 'R$ 12,00', creme: 'R$ 15,00' },
]
