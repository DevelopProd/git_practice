const receiptTitle = "Чек со скидкой"

function calcDiscountedPrice(price: number, percent: number): number {
  return price - (price * percent) / 100 
}

function printReceipt(price: number, percent: number, name: string): void {
  const finalPrice = calcDiscountedPrice(price, percent)
  console.log(`${name} – ${receiptTitle}: цена ${price}, скидка ${percent}%, к оплате ${finalPrice}`)
}

printReceipt(2000, 15, "Андрей")
printReceipt(1500,20,"Борис")