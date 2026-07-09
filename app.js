let text = document.getElementById('text');
let input = document.getElementById('input');

let wpm = document.getElementById('wpm');


let texts = [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "How vexingly quick daft zebras jump!",
    "Sphinx of black quartz, judge my vow.",
    "The five boxing wizards jump quickly.",
    "Jackdaws love my big sphinx of quartz.",
    "The quick onyx goblin jumps over the lazy dwarf.",
    "Amazingly few discotheques provide jukeboxes.",
    "The jay, pig, fox, zebra, and my wolves quack!",
    "Crazy Fredrick bought many very exquisite opal jewels."
];

let start ,txt = texts[Math.floor(Math.random()*texts.length)];
text.innerText=txt;
 
document.addEventListener('copy',(e)=>{
  e.preventDefault();
  alert("Copying is not allowed ❌");
})


// input k andar function k lye h
function startTimer(){
   if(!start) start=Date.now();

}
// button per click krne pr jo kam ho
function checkSpeed(){
  
   let input = document.getElementById('input').value;
    let sec =(Date.now()-start)/1000;
  document.getElementById("time").innerText=sec;
    let words = input.split(' ').length;
    let speed =Math.round(words/sec*60);
  document.getElementById('wpm').innerText=speed;
  
}
function resetTest(){
  input.value="";
  document.getElementById("time").innerText=0;
  document.getElementById('wpm').innerText=0;
  let start ,txt = texts[Math.floor(Math.random()*texts.length)];
text.innerText=txt;

}


