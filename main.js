//Informations
let names = ["Mohamed", "Aly", "Omr", "Heba"];
let passwords = [9247, 5553, 6677, 2211];
let emails = [
  "MohamedSBN@gmail.com",
  "alyalysdn@gmail.com",
  "omromrsbn@gmail.com",
  "HebaHelmy@gmail.com",
];
let PNumbers = [201000328938, 201010030430, 201212030918, 201008777895];
let container = document.createElement("div");
container.className = "cardc";
document.body.appendChild(container);
//Card Installer
function Rcard(Uusername, Upass, Uemail, UphoneNumber) {
  let card = document.createElement("div");
  card.className = "card";
  let username = document.createElement("h1");
  username.className = "cardN";
  username.innerHTML = `${Uusername}`;
  let PhoneNumber = document.createElement("p");
  PhoneNumber.className = "cardpn"; // الكلاس هنا cardpn
  PhoneNumber.innerHTML = `Phone Number : ${UphoneNumber}`;
  let email = document.createElement("p");
  email.className = "carde"; // الكلاس هنا carde
  email.innerHTML = `Email : ${Uemail}`;
  let password = document.createElement("p");
  password.className = "cardps"; // الكلاس هنا cardps
  password.innerHTML = `Password : ${Upass}`;
  card.appendChild(username);
  container.appendChild(card)
  //Card opener & Closer
  card.onclick = function showInfo() {
    // 1. التعديل هنا: سألنا عن password (الاسم الصحيح للمتغير)
    if (card.contains(password)) {
      PhoneNumber.remove(); // التعديل هنا: PhoneNumber بحرف P كابيتال
      email.remove();
      password.remove();
    } else {
      // 2. التعديل هنا: عدلنا الكلاسات لتطابق اللي فوق (.cardps, .carde, .cardpn)
      document
        .querySelectorAll(".cardps, .carde, .cardpn")
        .forEach((el) => el.remove());
        card.appendChild(PhoneNumber);
        card.appendChild(email);
        card.appendChild(password);
    }
  };
}
//Card repeater
for (let i = 0; i < 4; i++) {
  Rcard(names[i], passwords[i], emails[i], PNumbers[i]);
}