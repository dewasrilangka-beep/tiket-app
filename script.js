// Ganti dengan Firebase Config kamu
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "tiketku.firebaseapp.com",
  databaseURL: "https://tiketku-default-rtdb.firebaseio.com",
  projectId: "tiketku",
  storageBucket: "tiketku.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdefg"
};

// Init
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const tiketRef = db.ref("tiket");

const input = document.getElementById("nomorTiket");
const table = document.getElementById("tiketTable");
const searchBox = document.getElementById("searchBox");

// Tambah tiket
function tambahTiket() {
  const val = input.value.trim();
  if (val) {
    const newRef = tiketRef.push();
    newRef.set({ nomor: val });
    input.value = "";
  }
}

// Hapus tiket
function hapusTiket(id) {
  if (confirm("Hapus tiket ini?")) {
    tiketRef.child(id).remove();
  }
}

// Tampilkan tiket
tiketRef.on("value", snapshot => {
  const data = snapshot.val();
  table.innerHTML = "";
  let no = 1;
  const search = searchBox.value.toLowerCase();

  for (let id in data) {
    const nomor = data[id].nomor;
    if (nomor.toLowerCase().includes(search)) {
      table.innerHTML += `
        <tr>
          <td>${no++}</td>
          <td>${nomor}</td>
          <td><button class="btn btn-danger btn-sm" onclick="hapusTiket('${id}')">Hapus</button></td>
        </tr>`;
    }
  }
});

// Live search
searchBox.addEventListener("input", () => {
  tiketRef.once("value", snap => {
    const data = snap.val();
    table.innerHTML = "";
    let no = 1;
    const search = searchBox.value.toLowerCase();

    for (let id in data) {
      const nomor = data[id].nomor;
      if (nomor.toLowerCase().includes(search)) {
        table.innerHTML += `
          <tr>
            <td>${no++}</td>
            <td>${nomor}</td>
            <td><button class="btn btn-danger btn-sm" onclick="hapusTiket('${id}')">Hapus</button></td>
          </tr>`;
      }
    }
  });
});
