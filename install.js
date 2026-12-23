const releases={
  "abap-branding": "v0.1.0",
  "abap-business-documents": "v0.6.0",
  "abap-chart": "v0.6.0",
  "abap-document-archive": "v0.1.0",
  "abap-document-checks": "v0.1.0",
  "abap-document-flow": "v0.1.0",
  "abap-docx": "v0.6.0",
  "abap-einvoice": "v0.6.0",
  "abap-html": "v0.3.0",
  "abap-label": "v0.6.0",
  "abap-layout": "v0.2.0",
  "abap-output": "v0.4.0",
  "abap-pdf": "v0.10.0",
  "abap-sap-integration": "v0.2.1",
  "abap-templates": "v0.1.0",
  "abap-textblocks": "v0.3.0",
  "app-branding-editor": "v0.1.0",
  "app-chart-editor": "v0.5.0",
  "app-document-archive": "v0.1.0",
  "app-document-compare": "v0.2.0",
  "app-document-studio": "v0.8.0",
  "app-docx-template-editor": "v0.5.0",
  "app-einvoice-viewer": "v0.5.0",
  "app-html-editor": "v0.5.0",
  "app-label-editor": "v0.5.0",
  "app-output-manager": "v0.1.0",
  "app-pdf-form-editor": "v0.3.0",
  "app-textblock-editor": "v0.5.0",
  "integration-tests": "v0.7.0",
  "playground": "v0.2.0",
  "samples": "v0.2.0",
  "templates": "v0.7.0"
};
const versions=Object.fromEntries(Object.entries(releases).filter(([id])=>id.startsWith("abap-")));
const byId=id=>document.getElementById(id);
const task=byId('task'),target=byId('target');
const order=['abap-einvoice','abap-pdf','abap-docx','abap-html','abap-label','abap-chart','abap-branding','abap-templates','abap-document-checks','abap-business-documents'];
const sets={order,mapping:['abap-einvoice','abap-sap-integration'],output:['abap-output'],full:[...order,'abap-sap-integration','abap-output','abap-layout','abap-document-archive','abap-document-flow'],excel:['abap2xlsx']};
for(const name of Object.keys(versions))task.add(new Option(name,name));
function update(){
 const list=sets[task.value]||(task.value==="abap-business-documents"?order:task.value==="abap-sap-integration"?sets.mapping:[task.value]);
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
for(const repo of Object.keys(releases)){
 const li=document.createElement("li"),a=document.createElement("a");
 a.href="https://github.com/abap-documents/"+repo+"/releases/tag/"+releases[repo];
 a.textContent=repo+" "+releases[repo];li.append(a);byId("versions").append(li);
}
let files=[],generation=0;
function clearFiles(){
 generation++;
 files.forEach(u=>URL.revokeObjectURL(u));files=[];
 byId("downloads").replaceChildren();
 byId("trial-status").textContent="Fixed sample details · 19% VAT";
}
const processSteps=[
 ['Quotation','QUOTE','Check validity and apply a unit discount.'],
 ['Confirmation','ORDER','Choose an order confirmation and enter a new order number.'],
 ['Delivery','DELIVERY','Try a 1/2 shipment and check the price-free delivery note.'],
 ['Invoice','INVOICE','Check invoice XML, Word and the printable forms.'],
 ['Reminder','REMINDER','Review the open balance and payment date.'],
 ['Demand','DUNNING','Confirm the demand level and compare extracted files.']
];
function route(index){
 const [title,kind,tip]=processSteps[index];
 byId('stage').textContent=(index+1)+' / 6 · '+title+' — '+tip;
 byId('launch').href='/app-document-studio/projects.html?template='+['quotation-ready','order-confirmed','packing-slip','invoice-cover','payment-reminder','payment-reminder'][index]+'&kind='+kind;
 for(const [i,b] of [...byId('route').children].entries())b.setAttribute('aria-pressed',String(i===index));
}
processSteps.forEach(([title],i)=>{
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>route(i);
 byId('route').append(b);
});
route(0);
byId('trial').oninput=clearFiles;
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

const catalog=[
  {
    "group": "sales",
    "id": "sales-01",
    "title": "Angebot",
    "design": "Classic",
    "dir": "packs/sales/sales-01"
  },
  {
    "group": "sales",
    "id": "sales-02",
    "title": "Auftragsbestätigung",
    "design": "Modern",
    "dir": "packs/sales/sales-02"
  },
  {
    "group": "sales",
    "id": "sales-03",
    "title": "Rechnung",
    "design": "Industrial",
    "dir": "packs/sales/sales-03"
  },
  {
    "group": "sales",
    "id": "sales-04",
    "title": "Gutschrift",
    "design": "Minimal",
    "dir": "packs/sales/sales-04"
  },
  {
    "group": "purchasing",
    "id": "purchasing-05",
    "title": "Anfrage",
    "design": "Corporate",
    "dir": "packs/purchasing/purchasing-05"
  },
  {
    "group": "purchasing",
    "id": "purchasing-06",
    "title": "Bestellung",
    "design": "Classic",
    "dir": "packs/purchasing/purchasing-06"
  },
  {
    "group": "purchasing",
    "id": "purchasing-07",
    "title": "Bestelländerung",
    "design": "Modern",
    "dir": "packs/purchasing/purchasing-07"
  },
  {
    "group": "logistics",
    "id": "logistics-08",
    "title": "Lieferschein",
    "design": "Industrial",
    "dir": "packs/logistics/logistics-08"
  },
  {
    "group": "logistics",
    "id": "logistics-09",
    "title": "Packliste",
    "design": "Minimal",
    "dir": "packs/logistics/logistics-09"
  },
  {
    "group": "logistics",
    "id": "logistics-10",
    "title": "Versandetikett",
    "design": "Corporate",
    "dir": "packs/logistics/logistics-10"
  },
  {
    "group": "finance",
    "id": "finance-11",
    "title": "Mahnung",
    "design": "Classic",
    "dir": "packs/finance/finance-11"
  },
  {
    "group": "finance",
    "id": "finance-12",
    "title": "Zahlungsavis",
    "design": "Modern",
    "dir": "packs/finance/finance-12"
  },
  {
    "group": "finance",
    "id": "finance-13",
    "title": "Kontoauszug",
    "design": "Industrial",
    "dir": "packs/finance/finance-13"
  },
  {
    "group": "service",
    "id": "service-14",
    "title": "Servicebericht",
    "design": "Minimal",
    "dir": "packs/service/service-14"
  },
  {
    "group": "service",
    "id": "service-15",
    "title": "Wartungsprotokoll",
    "design": "Corporate",
    "dir": "packs/service/service-15"
  },
  {
    "group": "service",
    "id": "service-16",
    "title": "Reparaturauftrag",
    "design": "Classic",
    "dir": "packs/service/service-16"
  },
  {
    "group": "production",
    "id": "production-17",
    "title": "Fertigungsauftrag",
    "design": "Modern",
    "dir": "packs/production/production-17"
  },
  {
    "group": "production",
    "id": "production-18",
    "title": "Laufkarte",
    "design": "Industrial",
    "dir": "packs/production/production-18"
  },
  {
    "group": "production",
    "id": "production-19",
    "title": "Materialentnahmeschein",
    "design": "Minimal",
    "dir": "packs/production/production-19"
  },
  {
    "group": "quality",
    "id": "quality-20",
    "title": "Prüfprotokoll",
    "design": "Corporate",
    "dir": "packs/quality/quality-20"
  },
  {
    "group": "quality",
    "id": "quality-21",
    "title": "Abweichungsbericht",
    "design": "Classic",
    "dir": "packs/quality/quality-21"
  },
  {
    "group": "quality",
    "id": "quality-22",
    "title": "Zertifikat",
    "design": "Modern",
    "dir": "packs/quality/quality-22"
  },
  {
    "group": "hr",
    "id": "hr-23",
    "title": "Bescheinigung",
    "design": "Industrial",
    "dir": "packs/hr/hr-23"
  },
  {
    "group": "hr",
    "id": "hr-24",
    "title": "Einladung",
    "design": "Minimal",
    "dir": "packs/hr/hr-24"
  },
  {
    "group": "hr",
    "id": "hr-25",
    "title": "Informationsschreiben",
    "design": "Corporate",
    "dir": "packs/hr/hr-25"
  }
];
const english=[
  {
    "group": "sales",
    "id": "sales-01",
    "title": "Quotation",
    "design": "Classic",
    "dir": "en/packs/sales/sales-01"
  },
  {
    "group": "sales",
    "id": "sales-02",
    "title": "Order confirmation",
    "design": "Modern",
    "dir": "en/packs/sales/sales-02"
  },
  {
    "group": "sales",
    "id": "sales-03",
    "title": "Invoice",
    "design": "Industrial",
    "dir": "en/packs/sales/sales-03"
  },
  {
    "group": "sales",
    "id": "sales-04",
    "title": "Credit note",
    "design": "Minimal",
    "dir": "en/packs/sales/sales-04"
  },
  {
    "group": "purchasing",
    "id": "purchasing-05",
    "title": "Request for quotation",
    "design": "Corporate",
    "dir": "en/packs/purchasing/purchasing-05"
  },
  {
    "group": "purchasing",
    "id": "purchasing-06",
    "title": "Purchase order",
    "design": "Classic",
    "dir": "en/packs/purchasing/purchasing-06"
  },
  {
    "group": "purchasing",
    "id": "purchasing-07",
    "title": "Order change",
    "design": "Modern",
    "dir": "en/packs/purchasing/purchasing-07"
  },
  {
    "group": "logistics",
    "id": "logistics-08",
    "title": "Delivery note",
    "design": "Industrial",
    "dir": "en/packs/logistics/logistics-08"
  },
  {
    "group": "logistics",
    "id": "logistics-09",
    "title": "Packing list",
    "design": "Minimal",
    "dir": "en/packs/logistics/logistics-09"
  },
  {
    "group": "logistics",
    "id": "logistics-10",
    "title": "Shipping label",
    "design": "Corporate",
    "dir": "en/packs/logistics/logistics-10"
  },
  {
    "group": "finance",
    "id": "finance-11",
    "title": "Payment reminder",
    "design": "Classic",
    "dir": "en/packs/finance/finance-11"
  },
  {
    "group": "finance",
    "id": "finance-12",
    "title": "Remittance advice",
    "design": "Modern",
    "dir": "en/packs/finance/finance-12"
  },
  {
    "group": "finance",
    "id": "finance-13",
    "title": "Account statement",
    "design": "Industrial",
    "dir": "en/packs/finance/finance-13"
  },
  {
    "group": "service",
    "id": "service-14",
    "title": "Service report",
    "design": "Minimal",
    "dir": "en/packs/service/service-14"
  },
  {
    "group": "service",
    "id": "service-15",
    "title": "Maintenance record",
    "design": "Corporate",
    "dir": "en/packs/service/service-15"
  },
  {
    "group": "service",
    "id": "service-16",
    "title": "Repair order",
    "design": "Classic",
    "dir": "en/packs/service/service-16"
  },
  {
    "group": "production",
    "id": "production-17",
    "title": "Production order",
    "design": "Modern",
    "dir": "en/packs/production/production-17"
  },
  {
    "group": "production",
    "id": "production-18",
    "title": "Routing sheet",
    "design": "Industrial",
    "dir": "en/packs/production/production-18"
  },
  {
    "group": "production",
    "id": "production-19",
    "title": "Material withdrawal",
    "design": "Minimal",
    "dir": "en/packs/production/production-19"
  },
  {
    "group": "quality",
    "id": "quality-20",
    "title": "Inspection record",
    "design": "Corporate",
    "dir": "en/packs/quality/quality-20"
  },
  {
    "group": "quality",
    "id": "quality-21",
    "title": "Deviation report",
    "design": "Classic",
    "dir": "en/packs/quality/quality-21"
  },
  {
    "group": "quality",
    "id": "quality-22",
    "title": "Certificate",
    "design": "Modern",
    "dir": "en/packs/quality/quality-22"
  },
  {
    "group": "hr",
    "id": "hr-23",
    "title": "Attendance record",
    "design": "Industrial",
    "dir": "en/packs/hr/hr-23"
  },
  {
    "group": "hr",
    "id": "hr-24",
    "title": "Invitation",
    "design": "Minimal",
    "dir": "en/packs/hr/hr-24"
  },
  {
    "group": "hr",
    "id": "hr-25",
    "title": "Information letter",
    "design": "Corporate",
    "dir": "en/packs/hr/hr-25"
  }
];
byId('packLanguage').onchange=showPacks;
function showPacks(){
 const en=byId('packLanguage').value==='en';
 const list=(en?english:catalog).filter(t=>['group','design'].every(k=>!byId(k).value||t[k]===byId(k).value));
 byId('found').textContent=list.length+' templates';
 byId('packs').replaceChildren(...list.map(t=>{
  const card=document.createElement('article'),img=new Image(),title=document.createElement('h3');
  img.loading='lazy';img.src='previews/'+(en?'en-':'')+t.id+'.png';img.alt=t.title+' · '+t.design;
  title.textContent=t.title;title.lang=en?'en':'de';card.append(img,t.group.toUpperCase()+' · '+t.design,title);
  for(const [text,file] of [['Word','template.docx'],['PDF','output.pdf'],['Source','']]){
   const a=document.createElement('a');a.textContent=text;
   a.href='https://github.com/abap-documents/templates/'+(file?'raw/':'tree/')+releases.templates+'/'+t.dir+'/'+file;
   card.append(a);
  }
  return card;
 }));
}
for(const k of ['group','design']){
 for(const v of [...new Set(catalog.map(t=>t[k]))].sort())byId(k).add(new Option(v,v));
 byId(k).onchange=showPacks;
}
showPacks();
// Advance installation and catalog pins together when the platform release catches up.
fetch("https://api.github.com/repos/abap-documents/integration-tests/releases/latest")
 .then(r=>r.ok?r.json():null).then(async release=>{
   if(!/^v[0-9]+[.][0-9]+[.][0-9]+$/.test(release?.tag_name))return;
   const a=document.querySelector('#versions a[href*="/integration-tests/"]');
   a.textContent='integration-tests '+release.tag_name;
   a.href='https://github.com/abap-documents/integration-tests/releases/latest';
   const r=await fetch('https://raw.githubusercontent.com/abap-documents/integration-tests/'+release.tag_name+'/releases.json');
   if(!r.ok||["v0.4.0","v0.5.0","v0.6.0",releases["integration-tests"]].includes(release.tag_name))return;
   const manifest=await r.json();
   if(!Object.keys(versions).every(k=>/^v[0-9]+[.][0-9]+[.][0-9]+$/.test(manifest[k]?.tag)))return;
   for(const [repo,entry] of Object.entries(manifest)){
    if(!Object.hasOwn(releases,repo)||!/^v[0-9]+[.][0-9]+[.][0-9]+$/.test(entry.tag))continue;
    const link=document.querySelector('#versions a[href*="/'+repo+'/"]');
    if(Object.hasOwn(versions,repo))versions[repo]=entry.tag;
    link.textContent=repo+' '+entry.tag;
    link.href='https://github.com/abap-documents/'+repo+'/releases/tag/'+entry.tag;
   }
   update();
 }).catch(()=>{});
