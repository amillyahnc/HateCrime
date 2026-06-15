 async function init(){
  let link = "data.js"
  info = await fetch(link);
  data = await info.json();
 }


function ByBiasMotive(){
  let output = document.getElementById("output");
  let result = document.getElementById("result");
  let build = "";
  let f = 0, m = 0, p = 0;

for(let i = 0; i < data.length; i+=1) {
  console.log(i);
    let hatecrime = data[i];
    if(hatecrime.law_code_category_description == "FELONY"){
      f++;
    }else if(hatecrime.law_code_category_description == "MISDEMEANOR"){
      m++;
    }else if(hatecrime.law_code_category_description == "MISDEMEANOR"){
      p++;
    }
  }
 let chartData = [
    ["FELONY",f],
    ["MISDEMEANOR",m]
  ]
  
  //Discussion 4: Retrieve the type of chart to produce from the user's selection in the drop down box.
  let chartType = get("chartType").value;
  
  //Discussion 5: Display the chart of the aggregated data
  displayChart(chartData,"output",chartType)

}
function displayChart( data, id, type ){
  let chart = c3.generate({
    bindto: '#' + id,
    data: {
      columns: data,
      type:type
    }
  });
}
function get(id){
  return document.getElementById(id);
}
