 async function init(){
  let link = "data.js"
  info = await fetch(link);
  data = await info.json();
      
  let output = document.getElementById("output");
  let build = "";

  for(let i = 0; i < data.length; i+=1){
    let hatecrime = data[i];
       build += `<div class="fitted card">
                  <h3>${hatecrime.bias_motive_description}</h3>
                  <hr>
                  <p>${hatecrime.offense_description}</p>
                  <p>${hatecrime.complaint_precinct_code}</p>
                  <p>${hatecrime.patrol_borough_name}</p>
                  <hr>
                  <p>${hatecrime.complaint_year_number}</p>
                  <hr>
                  <p>${hatecrime.law_code_category_description}</p>
                </div>`;
    
  }
  output.innerHTML = build;
}
  


function ByPrecinct(){
  let output = document.getElementById("output");
  let precinct = document.getElementById("precinct").value;
  let result = document.getElementById("result");
  let build = "";

  for(let i = 0; i < data.length; i+=1){
    let hatecrime = data[i];
    if(hatecrime.complaint_precinct_code == precinct){
      build += `<div class="fitted card">
                  <h3>${hatecrime.bias_motive_description}</h3>
                  <hr>
                  <p>${hatecrime.offense_description}</p>
                  <p>${hatecrime.complaint_precinct_code}</p>
                  <p>${hatecrime.patrol_borough_name}</p>
                  <hr>
                  <p>${hatecrime.complaint_year_number}</p>
                  <hr>
                  <p>${hatecrime.law_code_category_description}</p>
                </div>`;
    }
  }
  output.innerHTML = build;
}