        var chengynumber=[
            {name:"小可",sexs:'男',id:'AS30656810',manglvel:"主管理"},
            {name:"小雨",sexs:'女',id:'AS23061205',manglvel:"主管理"},
            {name:"莉莉",sexs:'女',id:'BF16304571',manglvel:"副管理"},
            {name:"琳琳",sexs:'女',id:'BF74236589',manglvel:"副管理"},
            {name:"洛雨",sexs:'男',id:'CR40085206',manglvel:'普通区组长'},
            {name:"樱桃",sexs:'男',id:'CH48521176',manglvel:'危险区组长'}]
        var tbodys=document.querySelector(".hangc")
        var i=0
        while(i<chengynumber.length){
            var hangshunum=document.createElement("tr")
            tbodys.appendChild(hangshunum)
            for(var c in chengynumber[i]){
                var biaoge=document.createElement("td")
                biaoge.innerHTML=chengynumber[i][c]
                hangshunum.appendChild(biaoge)
            }
            var tds=document.createElement("td")
            tds.className="tdnamed"
            var textc=document.createElement("button")
            textc.className="aniunm1"
            textc.innerHTML="删除"
            tds.appendChild(textc)
            hangshunum.appendChild(tds)
            i++
        }
        var e=0
        var dianjishanchu=document.querySelectorAll(".aniunm1")
        var mimmanger=document.querySelector(".inputgf")
        while(e<dianjishanchu.length){
            dianjishanchu[e].onclick=function(){
                if (mimmanger.value=="sweet123baby520") {
                    tbodys.removeChild(this.parentNode.parentNode)
                    mimmanger.value=""
                }
                else{
                    alert("抱歉，当前无权删除")
                }
            }
            e++
        }
        var namemanger=document.querySelectorAll(".mynextmanger") //表单提交
        var sexs2=document.querySelector("#manorwomen") //提交男女性别
        var tijiaoanniu=document.querySelector("#queranniu2")
        function biaodanneirpanduan (){
            var hangshunum1=document.createElement("tr")
            var tds1=document.createElement("td") //放名称
            var tds2=document.createElement("td") //性别
            var tds3=document.createElement("td") //账号
            var tds4=document.createElement("td") //职位
            var tds5=document.createElement("td") //操作
            tds1.innerHTML=namemanger[0].value
            tds2.innerHTML = sexs2.value
            tds3.innerHTML=namemanger[1].value
            tds4.innerHTML=namemanger[2].value
            var textc1=document.createElement("button")
            tds1.className="tdnamed"
            tds2.className="tdnamed"
            tds3.className="tdnamed"
            tds4.className="tdnamed"
            tds5.className="tdnamed"
            textc1.className="aniunm1"
            textc1.innerHTML="删除"
            tds5.appendChild(textc1)
            hangshunum1.appendChild(tds1)
            hangshunum1.appendChild(tds2)
            hangshunum1.appendChild(tds3)
            hangshunum1.appendChild(tds4)
            hangshunum1.appendChild(tds5)
            tbodys.appendChild(hangshunum1)
            alert("添加成功")
        }
        tijiaoanniu.onclick=function () {
            if(namemanger[3].value=="sweet123baby520"){
                biaodanneirpanduan();
            }
            else{
                alert("密码错误！不可操作")
            }
        }