// Program has four parts: Data (sum of order, distance and if user is member, calculation of order delivery, decision about if delivery is free, and result).
//  Delivery rules are next: delivery is free for members, if order is above 70 gel, each KM costs 2, if below 4

//data

const totalOrder=60;
const distanceKM = 5;
const isMember = false;


//calculation
let rate = 4;
if(totalOrder>70){
   rate = 2
}
delivery = rate*distanceKM


//decision
if(isMember===true) {
    delivery = 0
}

//result
if(delivery ===0) {
    console.log(`Delivery is free for you`)
}
else {
    console.log(`Delivery is ${delivery} lari for you`)
}