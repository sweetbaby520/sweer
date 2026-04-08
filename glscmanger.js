        var shouzetext = document.querySelectorAll(".show2")
        var anniuj = document.querySelector(".showbut01")
        var anniuj2=document.querySelector(".showbut02")
        anniuj.children[0].children[0].onclick = function () {
            if(shouzetext[0].style.display == "none"){
                shouzetext[0].style.display = "block"
            }
            else{
                shouzetext[0].style.display = "none"
            }
        }
        anniuj.children[1].children[0].onclick = function () {
            if(shouzetext[1].style.display == "none"){
                shouzetext[1].style.display = "block"
            }
            else{
                shouzetext[1].style.display = "none"
            }
        }
        anniuj.children[2].children[0].onclick = function () {
            if(shouzetext[2].style.display == "none"){
                shouzetext[2].style.display = "block"
            }
            else{
                shouzetext[2].style.display = "none"
            }
        }
        anniuj2.children[0].children[0].onclick=function(){
            if(shouzetext[3].style.display=="none"){
            shouzetext[3].style.display="block"}
            else{
                shouzetext[3].style.display="none"
            }
        }
        anniuj2.children[1].children[0].onclick=function(){
            if(shouzetext[4].style.display=="none"){
            shouzetext[4].style.display="block"}
            else{
                shouzetext[4].style.display="none"
            }
        }
        anniuj2.children[2].children[0].onclick=function(){
            if(shouzetext[5].style.display=="none"){
            shouzetext[5].style.display="block"}
            else{
                shouzetext[5].style.display="none"
            }
        }