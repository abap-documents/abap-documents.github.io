const versions={
  "abap-business-documents": "v0.1.0",
  "abap-chart": "v0.5.0",
  "abap-docx": "v0.5.0",
  "abap-einvoice": "v0.5.0",
  "abap-html": "v0.2.0",
  "abap-label": "v0.5.0",
  "abap-output": "v0.1.0",
  "abap-pdf": "v0.9.0",
  "abap-sap-integration": "v0.1.0",
  "abap-textblocks": "v0.2.0"
};
const byId=id=>document.getElementById(id);
const task=byId('task'),target=byId('target');
const order=['abap-einvoice','abap-pdf','abap-docx','abap-html','abap-label','abap-chart','abap-business-documents'];
const sets={order,mapping:['abap-einvoice','abap-sap-integration'],output:['abap-output'],full:[...order,'abap-sap-integration','abap-output'],excel:['abap2xlsx']};
for(const name of Object.keys(versions))task.add(new Option(name,name));
function update(){
 const list=sets[task.value]||[task.value];
 target.disabled=task.value==='excel';
 byId('advice').textContent=target.disabled?'Follow the independent installation and compatibility guide for abap2xlsx.':'Use one package per repository in the order shown. Review the pinned dependencies before activation. Tests are automated only. SAP installation remains unverified.';
 byId('packages').replaceChildren(...list.map(name=>{
   const li=document.createElement('li'),a=document.createElement('a');
   const tag=target.disabled?'':versions[name]+target.value;
   a.href=target.disabled?'https://github.com/abap2xlsx/abap2xlsx':'https://github.com/abap-documents/'+name+'/tree/'+tag;
   a.textContent=name+' '+tag;li.append(a);return li;
 }));
}
task.onchange=target.onchange=update;update();
const cards=[...document.querySelectorAll('section[aria-labelledby="tools"] li')];
byId('search').oninput=()=>{
 const q=byId('search').value.trim().toLowerCase();
 cards.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));
 byId('count').textContent=cards.filter(c=>!c.hidden).length+' tools';
};
