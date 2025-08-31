<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Manajemen Tiket (Firebase)</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
<div class="container py-4">
  <h2>Manajemen Nomor Tiket</h2>

  <!-- Form tambah -->
  <div class="row g-3 mb-3">
    <div class="col-sm-9">
      <input type="text" id="nomorTiket" class="form-control" placeholder="Masukkan nomor tiket">
    </div>
    <div class="col-sm-3">
      <button onclick="tambahTiket()" class="btn btn-primary w-100">Tambah</button>
    </div>
  </div>

  <!-- Pencarian -->
  <input type="text" id="searchBox" class="form-control mb-3" placeholder="Cari nomor tiket...">

  <!-- Tabel -->
  <div class="table-responsive">
    <table class="table table-bordered table-striped align-middle">
      <thead class="table-dark">
        <tr>
          <th>No</th>
          <th>Nomor Tiket</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody id="tiketTable"></tbody>
    </table>
  </div>
</div>

<!-- Firebase -->
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js"></script>

<!-- Script JS -->
<script src="script.js"></script>
</body>
</html>
