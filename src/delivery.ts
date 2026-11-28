/** функция получает расстояние в километрах и возвращает цену доставки числом;
первые 5 км бесплатны;
каждый километр сверх 5 стоит 20 ₽;
для расстояния 8 км программа печатает точную строку ниже.*/ 

function calcDeliveryPrice(distancekm: number,) : number{
    if (distancekm <= 5){
        return 0
    }
        return (distancekm - 5) * 20
    
}

const distance = 8
console.log(`Доставка на ${distance} км: ${calcDeliveryPrice(distance)} ₽ `)