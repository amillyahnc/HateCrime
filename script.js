 async function init(){
  let link = "hatecrime.json"
  info = await fetch(link);
  data = await info.json();
      
  let output = document.getElementById("output");
  let build = "";

  for(let i = 0; i < data.length; i+=1) {
    let hatecrime = data[i];
    build += card(hatecrime);
    if(hatecrime.borough == "QUEENS"){
      q++;
    }else if(hatecrime.borough == "MANHATTAN"){
      m++;
    }else if(hatecrime.borough == "BROOKLYN"){
      bk++;
    }else if(hatecrime.borough == "BRONX"){
      bx++;
    }else if(hatecrime.borough == "STATEN ISLAND"){
      s++;
    }
}

function ByBorough(){
  let output = document.getElementById("output");
  let borough = document.getElementById("borough").value;
  let result = document.getElementById("result");
  let build = "";

  for(let i = 0; i < data.length; i+=1){
    let hatecrime = data[i];
    if(hatecrime.borough == borough){
      build += `<div class="fitted card">
                  <h3>${hatecrime.type}</h3>
                  <hr>
                  <p>${hatecrime.borough}</p>
                  <p>${hatecrime.precinct}</p>
                  <p>${hatecrime.description}</p>
                  <hr>
                  <p>${hatecrime.date}</p>
                  <hr>
                  <p>${hatecrime.status}</p>
                </div>`;
    }
  }
  output.innerHTML = build;
}
 }