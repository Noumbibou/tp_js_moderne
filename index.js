import message, {PI, carre} from "./mathUtils.js"
var x = 5
let y = 10
const z = 15

x = 20
y = 25
//z = 19 // C'est une erreur car on ne peut pas modifier une constante
function testScope() {
    if (true) {
        var a = "var visible partout";
        let b = "let visible ici seulement";
    }
    console.log(a);
    //console.log(b); // C'est une erreur car b n'est pas visible ici 
}
testScope();

function sayHello(name) {
    return 'bonjour ${name}';
}

const sayHelloArrow = (name) => {
    return 'bonjour ${name}';
}
// la difference entre la fonction et l'arrow function est que l'arrow function n'a pas de this


const person = {
    name: 'Sara',
    sayHello: function() {
        console.log("bonjour " + this.name);
    },
    // sayHelloArrow: () => {
    //     console.log("bonjour " + this.name);
    // },
};
person.sayHello();
// person.sayHelloArrow();


message();
console.log("PI = " + PI);
console.log("carre(5) = " + carre(5));

// exercice sur les tableaux
const fruits = ["pomme", "banane", "orange"];
fruits.push('kiwi');
fruits.pop();
console.log(fruits);

// Exercice 6
const num = [1, 2, 3, 4, 5];
//multiplier chaque element du tableau par 2
console.log(num.map((n) => n * 2));

// garde seulement les nombres pairs
console.log(num.filter((n) => n % 2 === 0));

// calcule la somme totale
console.log(num.reduce((sum, n) => sum + n, 0));

// exercice 7
console.log(num.find((n) => n > 3));
console.log(num.some((n) => n < 0));
console.log(num.every((n) => n > 0));

// Exercice 8: Objet et destructuration
const user = {
    id: 1,
    name: 'Ali',
    city: 'Rabat'
};

//Destructuration
const { name, city } = user;
console.log('${name} habite à ${city}');

// Renommage de la variable
const { name: fullName, ...rest } = user; 
console.log(fullName); 
console.log(rest); 

// Exercice 9: promise simple
const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result)); 

// exercice 10: async/await
async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers();

// exercice 11: template literal
const name2 = "Nadia"; 
const hour2 = new Date().getHours(); 
console.log(`Bonjour ${name2}, il est ${hour2}h`); 

// exercice 12: spread rest
const arr1 = [1, 2]; 
const arr2 = [...arr1, 3, 4]; 
console.log(arr2); 

function sum(...numbers) { 
return numbers.reduce((a, b) => a + b, 0); 
} 
console.log(sum(1, 2, 3, 4));

// exercice 13: Optional chaining et Nullish coalescing 
const settings = { theme: null }; 
console.log(settings.theme ?? "light"); 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email);  
console.log(user2.address?.city);  

