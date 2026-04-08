var xianshi1 = document.querySelector(".shiyanqicTable")
var xianshi2 = document.querySelector(".shiyanqicTablerequ")
var tijiaoaniu = document.querySelector(".tijiao1")
var Tableqicai = document.querySelector("#qicaiguanli2")
var tijiaolanzi = document.querySelector("#lanzi")
var lingquzongenu = document.querySelector(".qicailingqu")
var dalanziqu = document.querySelector(".Alnzi")
var zhonglanzilq = document.querySelector(".Blnzi")
var xiaolanzilq = document.querySelector(".Clnzi")
var xiaohezi = document.querySelector(".smallbox")
xianshi1.onclick = function () {
    if (Tableqicai.id == 'qicaiguanli2') {
        Tableqicai.id = "qicaiguanli"
    }
    else {
        Tableqicai.id = 'qicaiguanli2'
    }
}
xianshi2.onclick = function () {
    if (lingquzongenu.className == "qicailingqu") {
        lingquzongenu.className = "qicailingqu1"
    }
    else {
        lingquzongenu.className = "qicailingqu"
        biaogeyingc()
    }
}
tijiaoaniu.onclick = function () {
    if (tijiaolanzi.value == "A篮") {
        dalanziqu.className = "Alnzi1"
        zhonglanzilq.className = "Blnzi"
        xiaolanzilq.className = "Clnzi"
        xiaohezi.className = 'smallbox'
    }
    else if (tijiaolanzi.value == "B篮") {
        zhonglanzilq.className = "Blnzi1"
        dalanziqu.className = "Alnzi"
        xiaolanzilq.className = "Clnzi"
        xiaohezi.className = 'smallbox'
    }
    else if (tijiaolanzi.value == "C篮") {
        xiaolanzilq.className = "Clnzi1"
        dalanziqu.className = "Alnzi"
        zhonglanzilq.className = "Blnzi"
        xiaohezi.className = 'smallbox'
    }
    else if (tijiaolanzi.value == 'D篮') {
        xiaohezi.className = 'smallbox1'
        dalanziqu.className = "Alnzi"
        zhonglanzilq.className = "Blnzi"
        xiaolanzilq.className = "Clnzi"
    }
    else if (tijiaoaniu.value == 0) {
        biaogeyingc()
    }
}
function biaogeyingc(){
    dalanziqu.className = "Alnzi"
    zhonglanzilq.className = "Blnzi"
    xiaolanzilq.className = "Clnzi"
    xiaohezi.className = 'smallbox'
}
var tijiaoanniu1=document.querySelector(".tijaio2")
tijiaoanniu1.onclick=function(){
    var Alnzi1lingqu=document.createElement('table')
    var hang1=document.createElement("tr")
    var lie11=document.createElement("td")
    var lie12=document.createElement("td")
    var lie13=document.createElement("td")
    lie11.appendChild(dalanziqu.children[2].)
}