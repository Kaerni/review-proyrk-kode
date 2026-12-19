// nilai mahasiswa
var data=[]
var PASSWORD="admin123"

function login(u,p){
if(u=="admin"){
if(p==PASSWORD){
return true
}else{
return false
}
}else{
return false
}
}

function tambah(a,b,c,d,e,f){
if(a==undefined||a==""){return "error"}
if(b==undefined||b==""){return "error"}
if(c==undefined||c===""){return "error"}
if(d==undefined||d===""){return "error"}
if(e==undefined||e===""){return "error"}
if(f==undefined||f===""){return "error"}
if(c<0||c>100){return "error"}
if(d<0||d>100){return "error"}
if(e<0||e>100){return "error"}
if(f<0||f>100){return "error"}
for(var i=0;i<data.length;i++){
if(data[i].nim==b){return "duplikat"}
}
data.push({nama:a,nim:b,t:Number(c),u:Number(d),a:Number(e),h:Number(f)})
return "ok"
}

function hitung(a,b,c,d){
var x=a*0.2+b*0.3+c*0.4+d*0.1
x=Math.round(x*100)/100
var g
if(x>=85){g="A"}else{if(x>=70){g="B"}else{if(x>=55){g="C"}else{if(x>=40){g="D"}else{g="E"}}}}
var s
if(d<75){s="Tidak Lulus"}else{if(x>=55){s="Lulus"}else{s="Tidak Lulus"}}
return {na:x,g:g,s:s}
}

function cari(n){
for(var i=0;i<data.length;i++){
if(data[i].nim==n){return data[i]}
}
return null
}

function lap(){
console.log("=== LAPORAN NILAI ===")
console.log("NIM | Nama | Tugas | UTS | UAS | Hadir | Nilai Akhir | Grade | Status")
var total=0
var mx=-1
var mn=101
var nmx=""
var nmn=""
var lulus=0
var tl=0
var ga=0
var gb=0
var gc=0
var gd=0
var ge=0
for(var i=0;i<data.length;i++){
var r=hitung(data[i].t,data[i].u,data[i].a,data[i].h)
console.log(data[i].nim+" | "+data[i].nama+" | "+data[i].t+" | "+data[i].u+" | "+data[i].a+" | "+data[i].h+" | "+r.na+" | "+r.g+" | "+r.s)
total=total+r.na
if(r.na>mx){mx=r.na;nmx=data[i].nama}
if(r.na<mn){mn=r.na;nmn=data[i].nama}
if(r.s=="Lulus"){lulus=lulus+1}else{tl=tl+1}
if(r.g=="A"){ga=ga+1}
if(r.g=="B"){gb=gb+1}
if(r.g=="C"){gc=gc+1}
if(r.g=="D"){gd=gd+1}
if(r.g=="E"){ge=ge+1}
}
var rata=0
if(data.length>0){rata=Math.round(total/data.length*100)/100}
console.log("---")
console.log("Jumlah mahasiswa : "+data.length)
console.log("Rata-rata        : "+rata)
console.log("Tertinggi        : "+nmx+" ("+mx+")")
console.log("Terendah         : "+nmn+" ("+mn+")")
console.log("Lulus            : "+lulus)
console.log("Tidak lulus      : "+tl)
console.log("Grade A:"+ga+" B:"+gb+" C:"+gc+" D:"+gd+" E:"+ge)
return {rata:rata,lulus:lulus,tl:tl,jumlah:data.length}
}

function reset(){data=[]}

export {login,tambah,hitung,cari,lap,reset}
