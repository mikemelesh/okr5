//1
//a) join()

//2
let fact = 1
for(let i = 1; i < 8; i++){
    fact *= i;
}
console.log(fact);

//3
function GetAverage(Obj){
    if(Obj.lenght === 0) return 0;

    const total = Obj.reduce((acc, item) => acc + item.price, 0);
    return total/Obj.lenght;
};

const average = items.length ? items.reduce((sum, x) => sum + x.price, 0) / items.length : 0;
console.log(average);
console.log(GetAverage(
    [
        {product: 'q', price: 1000},
        {product: 'w', price: 250},
        {product: 'e', price: 100},
        {product: 'r', price: 870},
    ]
));

//4
const str = "jasduasdo oaj siofhai ijijiojqotjqojij j iqjwj  qtjiojqwjjwio"

const countVow = (text) => {
    const vowels = "ёеиоауыяэ";

    const res = {}

    text.toLowerCase().split('').forEach(char => {
        if (vowels.includes(char)){
            res[char] = (res[char] || 0) + 1;
        }
    });
    return res;
}
console.log(countVow(str));


//5
const output = document.getElementById("output")

document.addEventListener("keydown", (e) => {
    if (e.key === ' '){
        output.textContent += '_';
    }
    else if(e.key.length === 1) {
        output.textContent += e.key;
    }
    
})