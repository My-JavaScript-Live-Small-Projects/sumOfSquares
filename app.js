function processing(){let get = document.getElementById('userinput').value;
   
    // first convert input data into array 
    get = get.split(' ');
   
    let square = [];
    for(let i = 0;i < get.length;i++){square.push(get[i]*get[i])}
    
    // now we determine sum of array all elements 
    let sum = 0;
    for(let i = 0;i < square.length;i++){sum = sum + square[i]};
    let display = document.getElementById('displayResult');
    display.innerHTML = sum;
    // we can do it by map()also
    
}