const versions={
  "abap-business-documents": "v0.2.0",
  "abap-chart": "v0.6.0",
  "abap-docx": "v0.6.0",
  "abap-einvoice": "v0.6.0",
  "abap-html": "v0.3.0",
  "abap-label": "v0.6.0",
  "abap-output": "v0.2.0",
  "abap-pdf": "v0.10.0",
  "abap-sap-integration": "v0.2.1",
  "abap-textblocks": "v0.3.0"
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
const cards=[...document.querySelectorAll('section .grid li')];
byId('search').oninput=()=>{
 const q=byId('search').value.trim().toLowerCase();
 cards.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));
 byId('count').textContent=cards.filter(c=>!c.hidden).length+' results';
};
for(const repo of ["abap-business-documents", "abap-chart", "abap-docx", "abap-einvoice", "abap-html", "abap-label", "abap-output", "abap-pdf", "abap-sap-integration", "abap-textblocks", "app-chart-editor", "app-document-studio", "app-docx-template-editor", "app-einvoice-viewer", "app-html-editor", "app-label-editor", "app-pdf-form-editor", "app-textblock-editor", "integration-tests", "playground", "samples", "templates"]){
 const li=document.createElement("li"),a=document.createElement("a");
 a.href="https://github.com/abap-documents/"+repo+"/releases/latest";
 a.textContent=repo;li.append(a);byId("versions").append(li);
}
let files=[],generation=0;
function clearFiles(){
 generation++;
 files.forEach(u=>URL.revokeObjectURL(u));files=[];
 byId("downloads").replaceChildren();
 byId("trial-status").textContent="Fixed sample details · 19% VAT";
}
byId("trial").oninput=clearFiles;
byId("trial").onsubmit=async event=>{
 event.preventDefault();clearFiles();
 const n=generation,qty=byId("qty").valueAsNumber,price=byId("price").valueAsNumber;
 const status=byId("trial-status");
 status.textContent="Rendering six files in this browser…";
 try{
   const {make}=await import("/app-document-studio/business.js");
   const result=await make({number:"DEMO-42",seller:"Example AG",buyer:"North GmbH",items:[["Pump",qty,price]]});
   if(n!==generation)return;
   const xml=new DOMParser().parseFromString(new TextDecoder().decode(result.xml),"application/xml");
   const total=xml.getElementsByTagNameNS("*","DuePayableAmount")[0].textContent;
   status.textContent="Amount due "+total+" EUR · Sample output only";
   for(const [kind,data] of Object.entries(result)){
     const a=document.createElement("a");
     a.download="demo."+kind;a.textContent=kind.toUpperCase();
     a.href=URL.createObjectURL(new Blob([data]));files.push(a.href);
     byId("downloads").append(a);
   }
 }catch{if(n===generation)status.textContent="Could not render. Try the Studio link above."}
};
