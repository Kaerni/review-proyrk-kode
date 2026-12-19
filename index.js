import {login,tambah,lap,cari} from "./src/nilai.js"

var a=process.argv
var cmd=a[2]

// data contoh
tambah("Budi","E41250001",80,75,85,90)
tambah("Siti","E41250002",90,88,92,100)
tambah("Andi","E41250003",60,50,45,70)
tambah("Dewi","E41250004",70,65,72,80)

if(cmd=="laporan"){
lap()
}else if(cmd=="cari"){
var r=cari(a[3])
if(r==null){console.log("tidak ditemukan")}else{console.log(r)}
}else if(cmd=="tambah"){
if(login(a[3],a[4])){
var hasil=tambah(a[5],a[6],a[7],a[8],a[9],a[10])
console.log(hasil)
lap()
}else{
console.log("login gagal")
}
}else{
console.log("Perintah: laporan | cari <nim> | tambah <user> <pass> <nama> <nim> <tugas> <uts> <uas> <hadir>")
}
