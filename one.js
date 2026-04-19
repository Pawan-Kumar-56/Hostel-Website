let val = 0xCAFE;

let lastFour = val & 0xF;  

let count = 0;
let temp = lastFour;

while (temp > 0) {
    count += temp & 1; 
    temp = temp >> 1;    
}


if (count >= 3) {
    console.log("At least 3 of last 4 bits are ON");
} else {
    console.log("Less than 3 bits are ON");
}