/*

Kullanıcıdan Alınan Bilgilerle Dinamik Alışveriş Listesi Oluşturma

1) Kullanıcıya kaç adet ürün eklemek istediği sorulacaktır.
2) Kullanıcının verdiği sayı kadar:

    Ürün isimleri prompt ile alınacaktır.
    Alınan her ürün, bir diziye eklenecektir.

3) Tüm işlemler tamamlandıktan sonra:

    Oluşturulan alışveriş listesi console’a yazdırılacaktır.
    Listede toplam kaç ürün olduğu kullanıcıya gösterilecektir.

*/

let products = [];

let productNumber = Number(prompt("Kaç Adet Ürün Eklemek İstiyorsunuz?"));

if (productNumber < 0){
  alert("Negatif Bir Sayı Giremezsiniz");
}

if(productNumber === 0){
  alert("0 Giremezsiniz");
}

for (let i = 0; i < productNumber; i++) {
  let productName = prompt((i+1) + ". Ürümü Giriniz");

  if (productName === ""){
    alert("Ürün İsmi Girmeniz Gerekiyor");
  }
  products.push(productName);
}

console.log(`Ürünleriniz : ${products}`);