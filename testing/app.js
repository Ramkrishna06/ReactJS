let count = 0;

const par = document.createElement('p');
par.textContent = `Counter ${count}`

const button = document.createElement('button')
button.textContent = "Increment"

button.addEventListener('click' , ()=>{
    count++;
    console.log(count)
    par.textContent = `Counter ${count}`;
})


const parent = document.getElementById('root');
parent.append(par , button);