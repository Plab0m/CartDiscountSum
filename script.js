
function DiscountCalc(value, discount) {
  const discountValue = value - (value / 100) * discount;
  return discountValue;
}

function sumCart(discValMin, discPorcent) {
  const cart = [10, 20, 50, 100, 200];
  let cartValueDisc = 0;
  let cartFull = 0;
  cart.forEach((item) => {
    if (item >= discValMin) { /* SE : valor do item for maior ou igual ao valor minimo para desconto */
      cartValueDisc += DiscountCalc(item, discPorcent); /* aplica o desconto */
    } else {
      cartValueDisc += item; /* SE NAO : soma o item sem desconto */
    }
    cartFull += item;
  });
  console.log("Total: R$" + cartFull.toFixed(2));
  console.log("Total com desconto: R$" + cartValueDisc.toFixed(2));
  console.log(`Voce economizou: R$${(cartFull - cartValueDisc).toFixed(2)}`);
}

sumCart(50, 10);
