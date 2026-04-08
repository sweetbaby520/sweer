var biaoex = document.querySelector(".yanz")
var dengl = document.querySelector(".queran")
var argum = document.querySelector("#zhangh")
var pssa = document.querySelector("#mim")
var guanlib = document.querySelector(".yaopg1")
var wentetx = guanlib.querySelectorAll("tr")
var m = 0
while (m < wentetx.length) {
    if (wentetx[m].children[3].innerHTML == "安全") {
        wentetx[m].children[3].style.color = "green"
    }
    else if (wentetx[m].children[3].innerHTML == "危险等级") {
        wentetx[m].children[3].style.color = "black"
    }
    else if (wentetx[m].children[3].innerHTML == "易燃") {
        wentetx[m].children[3].style.color = "coral"
    }
    else {
        wentetx[m].children[3].style.color = "red"
    }
    m++
}
var yg=document.querySelector('.wujic')
var ygq=document.querySelector(".youjic")
var yichu=document.querySelector("#remo1")
var nextsd=document.querySelector(".nexty1")
var yooji = document.querySelector(".youj1")
var yoouji = yooji.querySelectorAll("tr")
var m1 = 0
while (m1 < yoouji.length) {
    if (yoouji[m1].children[3].innerHTML == "安全") {
        yoouji[m1].children[3].style.color = "green"
    }
    else if (yoouji[m1].children[3].innerHTML == "危险等级") {
        yoouji[m1].children[3].style.color = "black"
    }
    else if (yoouji[m1].children[3].innerHTML == "易燃") {
        yoouji[m1].children[3].style.color = "coral"
    }
    else {
        yoouji[m1].children[3].style.color = "red"
    }
    m1++
}
var quanx1 = document.querySelector("#quanbu")
quanx1.onclick = function () {
    var d = 0
    var d1 = 0
    if (quanx1.checked == true) {
        while (d < wentetx.length) {
            wentetx[d].children[4].children[0].checked = true
            d++
        }
    }
    else if (quanx1.checked == false) {
        while (d1 < wentetx.length) {
            wentetx[d1].children[4].children[0].checked = false
            d1++
        }
    }
}
var quanx2 = document.querySelector("#quanbu2")
quanx2.onclick = function () {
    var ms = 0
    var md = 0
    if (quanx2.checked == true) {
        while (ms < yoouji.length) {
            yoouji[ms].children[4].children[0].checked = true
            ms++
        }
    }
    else if (quanx2.checked == false) {
        while (md < yoouji.length) {
            yoouji[md].children[4].children[0].checked = false
            md++
        }
    }
}
var bl = 1
while (bl < wentetx.length) {
    wentetx[bl].children[4].children[0].onclick = function () {
        var nc = 1
        var nm = true
        while (nc < wentetx.length) {
            if (!wentetx[nc].children[4].children[0].checked) {
                nm = false
            }
            nc++
        }
        quanx1.checked = nm
    }
    bl++
}
var sv = 1
while (sv < yoouji.length) {
    yoouji[sv].children[4].children[0].onclick = function () {
        var mj = 1
        var fl = true
        while (mj < yoouji.length) {
            if (!yoouji[mj].children[4].children[0].checked) {
                fl = false
            }
            mj++
        }
        quanx2.checked = fl
    }
    sv++
}
var kongzhib = document.querySelector(".xianshib1")
kongzhib.children[0].onclick = function () {
    guanlib.className = "AH01"
    yg.style.display="none"
}
kongzhib.children[1].onclick = function () {
    guanlib.className = "yaopg"
    yg.style.display="block"
}
kongzhib.children[3].onclick = function () {
    yooji.className = "AH01"
    ygq.style.display="none"
}
kongzhib.children[4].onclick = function () {
    yooji.className = "youj"
    ygq.style.display="block"
}
var tjanniu = document.querySelector(".xinj")
var miwen = document.querySelector(".mimal")
tjanniu.onclick = function () {
    if (miwen.value == "tj@20074fd") {
        tianjiach()
        miwen.value = ""
        alert("添加成功")
    }
    else if (miwen.value == "") {
        alert("密码不能为空！！！")
    }
    else {
        alert('密码错误！请重新输入！')
    }
}
var find_r = document.querySelector("#leix")
var names1 = document.querySelector("#name1")//化学药品中文名
var names2 = document.querySelector(".name2")//化学式
var fznumber = document.querySelector(".shuzik")//获取分子原子质量
var leixp = document.querySelector("#xuanz1")//管理类型
function tianjiach() {
    var hang = document.createElement("tr")
    var lie1 = document.createElement("td")
    var lie2 = document.createElement("td")
    var lie3 = document.createElement("td")
    var lie4 = document.createElement("td")
    var lie5 = document.createElement("td")//选框
    var cko = document.createElement("input")
    cko.type = "checkbox"
    lie1.textContent = names1.value
    lie2.textContent = names2.value
    lie3.textContent = fznumber.value
    lie4.textContent = leixp.value
    if (leixp.value == "安全") {
        lie4.style.color = "green"
    } else if (leixp.value == "易燃" || leixp.value == "易燃金属" || leixp.value == "易燃粉末") {
        lie4.style.color = "coral"
    } else {
        lie4.style.color = "red"
    }
    lie5.appendChild(cko)
    hang.appendChild(lie1)
    hang.appendChild(lie2)
    hang.appendChild(lie3)
    hang.appendChild(lie4)
    hang.appendChild(lie5)
    if (find_r.value == "无机单质" || find_r.value == "无机化合物") {
        guanlib.appendChild(hang)
    }
    else if (find_r.value == "有机化合物") {
        yooji.appendChild(hang)
    }
    else {
        alert("请选择类型")
    }
}
var shanremove=document.querySelector(".shanre")
shanremove.onclick=function(){
    var ty=1
    var yjo=1
    while (ty<wentetx.length) {
        if(wentetx[ty].children[4].children[0].checked==true){
            wentetx[ty].remove()
        }
        ty++
    }
    while(yjo<yoouji.length){
        if(yoouji[yjo].children[4].children[0].checked==true){
            yoouji[yjo].remove()
        }
        yjo++
    }
}
var shianshow=document.querySelector(".xianshib2s")
dengl.onclick = function () {
    if ((argum.value == "miaolp520" && pssa.value == "yt447pmk") || (argum.value == "liujy11" && pssa.value == "74mnpl63")) {
        biaoex.style.display="none"
        guanlib.className="yaopg"
        yooji.className="youj"
        yichu.id="remo"
        nextsd.className="nexty"
        kongzhib.className="xianshib"
        yg.className="wujic1"
        ygq.className="youjic1"
        shianshow.className='xianshib2'
        alert("登录成功")
        pssa.value = null
    }
    else if(argum.value == "" || pssa.value == ""||argum.value===null||pssa.value===null){alert("密码或账号不能为空")}
    else {
        alert('密码错误或账号不存在')
    }
}
var shownban=document.querySelector("#headpath")
kongzhib.children[6].onclick=function(){
    if(shownban.innerHTML=="请注意！！！危险药品泄露，注意安全！！！"){
        alert("当前已经进入警戒状态")
    }else{
    shownban.innerHTML="请注意！！！危险药品泄露，注意安全！！！"
    shownban.style.backgroundColor="red"}
}
kongzhib.children[7].onclick=function(){
    if(shownban.innerHTML=="请注意！！！危险药品泄露，注意安全！！！"){
    shownban.innerHTML="警报解除！已经安全"
    shownban.style.backgroundColor="greenyellow"
    }
    else{
        alert("当前不在警戒状态")
    }
}
kongzhib.children[8].onclick=function(){
    if(shownban.innerHTML=="警报解除！已经安全"){
    shownban.innerHTML="❤你好，欢迎来到喵喵的化学实验室管理系统❤"
    shownban.style.backgroundColor="aquamarine"
    }
    else if(shownban.innerHTML=="请注意！！！危险药品泄露，注意安全！！！"){
        alert("请先解除报警再复位！！！")
    }
    else{
        alert("当前已经完成复位或未进入过警戒状态无需再点击")
    }
}