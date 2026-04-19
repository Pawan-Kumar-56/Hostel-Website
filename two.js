let  val=0xCAFE;

let val1=((val & 0x00FF) << 8) | (val >> 8);
  
console.log(val1.toString(16).toUpperCase());

console.log(4*3**2**2);

console.log(1+2**3*4/5>>2);