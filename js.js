const dropList = document.querySelectorAll("select"),
getButton = document.querySelector("form button");

var result=document.getElementById('result');
//  console.log(from,toCurrency,getButton)

fetch('https://api.frankfurter.app/currencies')
.then((resq)=>resq.json())
.then((data)=>{
    let currencies=Object.entries(data);
    for(var i=0;i<currencies.length;i++){
        var option=`<option value="${currencies[i][0]}">${currencies[i][0]}</option>`; 
        dropList[0].innerHTML +=option;
        dropList[1].innerHTML +=option;
    }
} )

// this is for selecting flag img
dropList[0].addEventListener("change", (event) => {
    var tem=event.target.value
    // console.log(country_list[tem])
    let imgTag = document.getElementById("img1"); 
    imgTag.src = `https://flagcdn.com/48x36/${country_list[tem].toLowerCase()}.png`;
  });

dropList[1].addEventListener("change", (event) => {
    var tem=event.target.value
    // console.log(country_list[tem])
    let imgTag = document.getElementById("img2"); 
    imgTag.src = `https://flagcdn.com/48x36/${country_list[tem].toLowerCase()}.png`;
  });


  getButton.addEventListener('click',()=>{
    var from=dropList[0].value
    var to=dropList[1].value
    var amount=document.getElementById('inputFrom').value;
    if (from === to){
      // alert("")
      result.innerHTML=`Pls select different currency`
    }
    else{
      convert(from,to,amount)
    }

  })


function convert(from,to,amount){
  // console.log(from,to,amount)
  fetch(`https://api.frankfurter.app/latest?base=${from}&symbols=${to}`)
  .then((resp) => resp.json())
  .then((data) => {
    const convertedAmount = (amount * data.rates[to]).toFixed(2);
    // alert(`${amount} ${from} = ${convertedAmount} ${to}`);
    result.innerHTML=`${amount} ${from} = ${convertedAmount} ${to}`;
  })
  .catch((error)=>{
    console.log(error)
    result.innerHTML=`Something went wrong!!`
  })
}

const exchangeIcon = document.querySelector("form .icon");
exchangeIcon.addEventListener("click", ()=>{
    console.log("befo",dropList[0].value,dropList[1].value)
   
    var tem=dropList[0].value
    dropList[0].value=dropList[1].value
    dropList[1].value=tem
    console.log("after",dropList[0].value,dropList[1].value)

    var imgTag = document.getElementById("img1"); 
    imgTag.src = `https://flagcdn.com/48x36/${country_list[dropList[0].value].toLowerCase()}.png`;
    
    var imgTag = document.getElementById("img2"); 
    imgTag.src = `https://flagcdn.com/48x36/${country_list[dropList[1].value].toLowerCase()}.png`;

})