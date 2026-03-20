const billEl=document.getElementById('bill-amount')
const tipEl=document.getElementById('tip-percentage')
const button=document.getElementById('button')
const spanEl=document.getElementById('total')

button.addEventListener('click',function(e){
   const val1=billEl.value;
   const val2=tipEl.value;
   const totalval=val1*(1+val2/100);
   spanEl.innerHTML=totalval.toFixed(2)

})