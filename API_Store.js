fetch("https://fakestoreapi.com/products")
.then(function(res){
  return res.json()
})
.then(function(data){
  console.log(data)
  myfunction(data)
})
.catch(function(error){
  console.log(error)
})

function myfunction(data){
    let main=document.querySelector(".main")

   for(let i=0;i<data.length;i++){
    let div=document.createElement("div")
    

    main.appendChild(div)
    div.classList.add("one")
    div.innerHTML= `<img src="${data[i].image}"><h3>${data[i].title}</h3>`
    
    let div1 = document.createElement("div")
    let price = document.createElement("div")
    let rating = document.createElement("div")

    div.appendChild(div1)
    div1.appendChild(price)
    div1.appendChild(rating)
    div1.classList.add("two")

    price.innerHTML = `<h4>Price:$ ${data[i].price}</h4>`
    rating.innerHTML =`<h4>Rating: ${data[i].rating.rate}</h4>`
    
   }
}