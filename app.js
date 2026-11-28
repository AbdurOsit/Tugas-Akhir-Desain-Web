$(function() {
    let totalSaldo = 0;

    // 1. Memuat profil pengguna dari data/users.json via AJAX
    $.ajax({
        url: 'data/users.json',
        method: 'GET',
        dataType: 'json'
    }).done(function(data) {
        $('#nama-user').text(data.nama);
        $('#lokasi-user').text(data.lokasi);
    }).fail(function() {
        console.log("Gagal memuat data/users.json");
    });

    // 2. Memuat data transaksi awal dari data/product.json via AJAX
    $.ajax({
        url: 'data/product.json',
        method: 'GET',
        dataType: 'json'
    }).done(function(data) {
        $.each(data, function(index, item) {
            tambahTransaksiKeDOM(item.jenis, item.keterangan, item.nominal);
        });
    }).fail(function() {
        console.log("Gagal memuat data/product.json");
    });

    // 3. Event submit form transaksi baru
    $('#formKeuangan').on('submit', function(e) {
        e.preventDefault(); 
        
        let jenis = $('#jenisTransaksi').val();
        let keterangan = $('#inputKeterangan').val().trim();
        let nominal = parseInt($('#inputNominal').val());
        let adaError = false;

        if (keterangan === "") {
            $('#errorKeterangan').show();
            adaError = true;
        } else {
            $('#errorKeterangan').hide();
        }

        if (isNaN(nominal) || nominal <= 0) {
            $('#errorNominal').show();
            adaError = true;
        } else {
            $('#errorNominal').hide();
        }

        if (!adaError) {
            tambahTransaksiKeDOM(jenis, keterangan, nominal);
            this.reset();
            $('#inputKeterangan').focus();
        }
    });

    // 4. Fungsi manipulasi DOM untuk merender riwayat dan menghitung saldo
    function tambahTransaksiKeDOM(jenis, keterangan, nominal) {
        let elemenList = '';

        if (jenis === 'masuk') {
            totalSaldo += nominal;
            elemenList = `
                <li class="uang-masuk">
                    <span>${keterangan}</span>
                    <span class="nominal-masuk">+ Rp ${nominal.toLocaleString('id-ID')}</span>
                </li>
            `;
        } else {
            totalSaldo -= nominal;
            elemenList = `
                <li class="uang-keluar">
                    <span>${keterangan}</span>
                    <span class="nominal-keluar">- Rp ${nominal.toLocaleString('id-ID')}</span>
                </li>
            `;
        }

        $('#text-saldo').text(totalSaldo.toLocaleString('id-ID'));
        $('#listRiwayat').prepend(elemenList);
    }
});