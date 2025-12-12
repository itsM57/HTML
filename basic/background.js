function change(){
    let colour = ["gold","blue","grey","yellow","green","red"];

    let c = colour[Math.floor(Math.random()*colour.length)];
    document.body.style.backgroundColor = c;
}