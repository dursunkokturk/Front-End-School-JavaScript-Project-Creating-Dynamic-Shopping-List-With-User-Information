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

let productNumber;

do {
  productNumber = Number(prompt("Kaç Adet Ürün Eklemek İstiyorsunuz?"));

  if (isNaN(productNumber)) {
    alert("Sayısal Bir Değer Giriniz");
  } else if (productNumber <= 0) {
    alert("0 veya Negatif Bir Sayı Giremezsiniz");
  }
} while (isNaN(productNumber) || productNumber <= 0);

for (let i = 0; i < productNumber; i++) {
  let productName;
  do {
    productName = prompt((i + 1) + ". Ürümü Giriniz");
    if (productName === null || productName === "" || productName.trim() === "") {
      alert("Ürün İsmi Girmeniz Gerekiyor");
    }
  } while (productName === null || productName === "" || productName.trim() === "");
  products.push(productName);
}

console.log(`Ürünleriniz : ${products}`);