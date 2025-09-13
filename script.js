const produto = document.getElementById("produto");
const imgProduto =document.getElementById("img-produto");
const infoExtra =document.getElementById("info-extra")
// troca de imagemao passar o mouse:
// o mouseover troca quando o mouse passar em cima do elemento
imgProduto.addEventListener("mouseover", () =>{
    imgProduto.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTmY9nwoStARuQYAfsjmCkUJhkdIAdgexxwg&s"
});
imgProduto.addEventListener("mouseout",() => {
    imgProduto.src = "https://files.tecnoblog.net/wp-content/uploads/2025/03/iphone-17-pro-asherdipps.png"
})
produto.addEventListener("mouseover",()=>{
   infoExtra.classList.add("mostrar")
   produto.classList.add("mudanca") 
})
produto.addEventListener("mouseout",()=>{
    infoExtra.classList.remove("mostrar")
   produto.classList.remove("mudanca")
})