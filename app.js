const $=s=>document.querySelector(s), theme=$('#theme'),menu=$('#menu'),nav=$('nav')
function mode(light){document.body.classList.toggle('light',light);theme.textContent=light?'☾':'☼'}
mode(localStorage.cycle==='day')
theme.onclick=()=>{mode(!document.body.classList.contains('light'));localStorage.theme=document.body.classList.contains('light')?'light':'dark'}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}
const data=[
['01-StockPulse','StockPulse','Financial news and market prices in one warehouse.','Our team combined stock prices and financial news using Airflow, dbt and DuckDB. The warehouse powers nine dashboards and a REST API. The repository includes the workflows, transformation models and data quality checks.','ahmedagoda/-stock-pipeline','7485057838751416321'],
['02-Africa-MENA','Africa & MENA','Comparing development across 71 countries over 20 years.','We reshaped World Bank tables and flattened UN API responses with pandas. Ten checks helped us validate 1,420 country-year observations for comparisons of health, education, income and internet access.','','7542211967478861825'],
['03-Amazon-Sales','Amazon Sales','Tracking monthly sales, costs and units sold in Power BI.','I cleaned duplicate and inconsistent records in Power Query. I built a star schema with one fact table and four dimensions, then created a DAX calendar to compare sales by year, quarter and month.','','7409621676944015361'],
['04-Hadoop','Hadoop MapReduce','Grouping user activity by country across 20 reducers.','Our Java mapper reads activity scores. A custom partitioner routes records to country-specific reducers and a combiner reduces network traffic. The repository covers the country job. Our team presentation also covers movie ratings by genre.','ahmedagoda/Hadoop_Project','7463674096753586178'],
['05-Database-Security','Database Security','Can separate reports reveal a protected salary?','I implemented discretionary and role-based controls in SQL Server, tested role inheritance and compared the information available through separate views. The lab explores what a reader can infer by comparing aggregate results.','ahmedagoda/-Access-Control-and-Inference-Control-in-Database-Security.','7388578689023918080'],
['06-Cinema-Intelligence','Cinema Intelligence','Inferring relationships across a cinema knowledge graph.','We modeled films, actors, directors, screenings and tickets in 18 OWL classes. HermiT inferred relationships that we compared with manually entered facts. We then explored the graph using SPARQL and RDFLib.','','']]
const d=$('dialog')
data.forEach(([file,title,sub,detail,repo,post])=>{
 const b=document.createElement('button');b.className='project';b.innerHTML='<img width="1734" style="height:auto;aspect-ratio:1.91" loading="lazy" src="'+file+'.webp" alt="'+title+'"><p>'+sub+'<b aria-hidden="true">+</b></p>';$('.grid').append(b)
 b.onclick=()=>{$('#projectTitle').textContent=title;$('dialog img').src=file+'.webp';$('dialog p').textContent=detail;$('dialog .actions').innerHTML=(file.startsWith('02')?'<button class="btn primary" data-go="earth">Explore globe</button>':repo?'<a class="btn primary" href="https://github.com/'+repo+'">View code</a>':'')+'<a class="btn" href="https://www.linkedin.com/'+(post?'feed/update/urn:li:activity:'+post+'/">Project post':'in/ahmed-ayman-g/details/projects/">LinkedIn projects')+'</a>';d.showModal();d.scrollTop=0}
})
$('#close').onclick=()=>d.close()
d.onclick=e=>{if(e.target===d)d.close()}
