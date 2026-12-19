import test from "node:test"
import assert from "node:assert/strict"
import {login,tambah,hitung,cari,lap,reset} from "../src/nilai.js"

test("login benar dan salah",()=>{
assert.equal(login("admin","admin123"),true)
assert.equal(login("admin","salah"),false)
assert.equal(login("budi","admin123"),false)
})

test("tambah mahasiswa valid",()=>{
reset()
assert.equal(tambah("Budi","E1",80,75,85,90),"ok")
assert.equal(cari("E1").nama,"Budi")
})

test("tambah menolak data kosong dan di luar rentang",()=>{
reset()
assert.equal(tambah("","E1",80,75,85,90),"error")
assert.equal(tambah("Budi","E1",101,75,85,90),"error")
assert.equal(tambah("Budi","E1",80,-1,85,90),"error")
})

test("tambah menolak NIM duplikat",()=>{
reset()
tambah("Budi","E1",80,75,85,90)
assert.equal(tambah("Siti","E1",90,90,90,90),"duplikat")
})

test("hitung nilai akhir dan grade",()=>{
assert.deepEqual(hitung(80,75,85,90),{na:81.5,g:"B",s:"Lulus"})
assert.equal(hitung(100,100,100,100).g,"A")
assert.equal(hitung(0,0,0,100).g,"E")
})

test("hitung status tidak lulus jika kehadiran < 75",()=>{
assert.equal(hitung(100,100,100,60).s,"Tidak Lulus")
})

test("cari mengembalikan null jika tidak ada",()=>{
reset()
assert.equal(cari("X"),null)
})

test("lap menghitung ringkasan",()=>{
reset()
tambah("Budi","E1",80,75,85,90)
tambah("Andi","E2",60,50,45,70)
const log=console.log
console.log=()=>{}
const r=lap()
console.log=log
assert.equal(r.jumlah,2)
assert.equal(r.lulus,1)
assert.equal(r.tl,1)
})
