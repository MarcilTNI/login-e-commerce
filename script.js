const load = document.querySelector('.area-loading')
const ctn1 = document.querySelector('.container')
const ctn2 = document.querySelector('.container2')
const err = document.querySelector('.popup-error')
const success = document.querySelector('.popup-success')
const btn = document.querySelector('#btnLRR')
const btnShowNavPrd = document.querySelector('#btnShowNavPrd')
const btnCloseNavBar = document.querySelector('#closeNavBar')
const navBar = document.querySelector('.nav-produk-mobile')

btnShowNavPrd.addEventListener('click', () => {
    navBar.classList.add('navAktif')
    console.log('klikk')
})

btnCloseNavBar.addEventListener('click', () => {
    navBar.classList.remove('navAktif')
})

const produkList = {
    elektronik: [
        {
            id: 1,
            nama: 'Laptop',
            harga: 6400000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.gSiGC8Dexd0_iYzsaWZDoAHaEK?pid=Api&P=0&h=220'
        },
        {
            id: 2,
            nama: 'Tablet',
            harga: 3100000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.8GKtVn-yEWm5jY6WFluSnAHaEO?pid=Api&P=0&h=220'
        },
        {
            id: 3,
            nama: 'Iphone 17 Pro Max',
            harga: 18400000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.00rpkiYVxlZjlc4ikclutwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 4,
            nama: 'Magic Com',
            harga: 830000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.hjX9VWUBHmpZ5CvuhDrWlAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 5,
            nama: 'Tws Monster',
            harga: 145000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.erOsO3K-7KbHSuWAbIbn7QHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 6,
            nama: 'Tv 32Inch',
            harga: 2300000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.u10XKPhTk59nswaOskJS0AHaE8?pid=Api&P=0&h=220'
        },
        {
            id: 7,
            nama: 'Speaker Bluetooth',
            harga: 1000000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.YU9oUWeGB02b_yDoM4GsFgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 8,
            nama: 'Kulkas',
            harga: 3100000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.NvnWKP8c5h4xBD_a1fiTjAHaF7?pid=Api&P=0&h=220'
        },
        {
            id: 9,
            nama: 'Blender',
            harga: 1050000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.tpzQspWS63Zyc3eYPtt30AHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 10,
            nama: 'Microwave',
            harga: 1999999,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.iRWWHNaXjFkli1oNkMrwWgHaEi?pid=Api&P=0&h=220'
        },
    ],
    perabotan: [
        {
            id: 11,
            nama: 'Meja Makan',
            harga: 3100200,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.Z0Nc3j1Jb2ElCEZ71JnKEwHaIJ?pid=Api&P=0&h=220'
        },
        {
            id: 12,
            nama: 'Kursi Tamu',
            harga: 2780000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP._CMdR3KfLuhnPltKQPjpkAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 13,
            nama: 'Lemari Pakaian',
            harga: 2300000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.D1lCF48AQlgoMwiNwjH7uwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 14,
            nama: 'Rak Buku',
            harga: 1020000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.g6OXlxmRlN3fCAgtlOi2ZAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 15,
            nama: 'Lampu Gantung',
            harga: 999999,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.w4ssMiLHLR7lYE_qPetEeQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 16,
            nama: 'Sofa',
            harga: 2000000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.PIfjBQLqoEy8tr_tVnEPKAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 17,
            nama: 'Karpet',
            harga: 300000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.V3XncLS86-xfk3J23fqf6AHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 18,
            nama: 'Tempat Tidur',
            harga: 6900000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.Z6EYrnwW-r8NvojCjRkCOQHaE8?pid=Api&P=0&h=220'
        },
        {
            id: 19,
            nama: 'Cermin Berdiri',
            harga: 120000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.JPz8y4CnMB49NMqIXfxM9QHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 20,
            nama: 'Meja Kopi',
            harga: 200000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.bbkyz1kMaOFjxHu4uGTQwwHaHa?pid=Api&P=0&h=220'
        },
    ],
    makanan: [
        {
            id: 21,
            nama: 'Roti Tawar',
            harga: 20000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.J5Lp5vt52DKVgov45X022wHaFj?pid=Api&P=0&h=220'
        },
        {
            id: 22,
            nama: 'Mie Instan',
            harga: 2500,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.YTr9LEfBdkNa4DnSpR3tVgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 23,
            nama: 'Cokelat Batang',
            harga: 15000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.I37ccPW_JzOApiQbvuu7FwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 24,
            nama: 'Susu Kotak',
            harga: 17300,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.BPpXGv3bEuJBsedS6bh8oQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 25,
            nama: 'Telur',
            harga: 2000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.TNKXGqbO72AgwUsmiY5uhAHaE8?pid=Api&P=0&h=220'
        },
        {
            id: 26,
            nama: 'Minyak Goreng',
            harga: 23000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.u6RDJg0FHjMO6yRoAg4-UwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 27,
            nama: 'Apel/100gr',
            harga: 18000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.ZkU0PbbV-DbN3Dy51Z4f0QHaE8?pid=Api&P=0&h=220'
        },
        {
            id: 28,
            nama: 'Kacang Almond/500gr',
            harga: 20000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.BO8CfQ6kE7GjqGVqV72qkgHaEL?pid=Api&P=0&h=220'
        },
        {
            id: 29,
            nama: 'Keju',
            harga: 26000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.5aetHAgN-FVpdZGnrWQQxwHaFj?pid=Api&P=0&h=220'
        },
        {
            id: 30,
            nama: 'Biskuit',
            harga: 7600,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.3THY-bhVROv4HBnZRW9AsAHaHa?pid=Api&P=0&h=220'
        },
    ],
    edukasi: [
        {
            id: 31,
            nama: 'Buku Pelajaran',
            harga: 23000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.2RUEiQaXsw5JhWmv9DQIkgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 32,
            nama: 'Pensil',
            harga: 8000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.68zRjG4uefRudzOjR6a-iAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 33,
            nama: 'Pulpen',
            harga: 13000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.xMy33msV0gxRWviV_vJxBwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 34,
            nama: 'Buku Catatan',
            harga: 25000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.yZzeku1bnST8Rrmfs_LuHgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 35,
            nama: 'Penghapus',
            harga: 1500,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.x1JCgdOdIFFxlIdJiRZIzQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 36,
            nama: 'Penggaris',
            harga: 2000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.C8D_saJYIJHp4GFZLyzYFQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 37,
            nama: 'Marker Warna',
            harga: 18000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.6xwccPrJ_E7lDR1unXDxSAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 38,
            nama: 'Notebook Spiral',
            harga: 20000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.YFVDdM31QdZUTNPIqItiVQHaHT?pid=Api&P=0&h=220'
        },
        {
            id: 39,
            nama: 'Highlighter',
            harga: 5000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.GfhSSUBHqf9TgnPD2DEY4gHaG_?pid=Api&P=0&h=220'
        },
        {
            id: 40,
            nama: 'Kalkulator',
            harga: 21000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.3dYKwHzxSl3BK0_vv1A50QHaHa?pid=Api&P=0&h=220'
        },
    ],
    fashion: [
        {
            id: 41,
            nama: 'Kaos',
            harga: 135000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.-ftGOstSWJCv3Uy9wM-JMAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 42,
            nama: 'Jaket',
            harga: 425000,
            gambar: 'https://sp.yimg.com/ib/th?id=OPHS.HLDYu2vrHfMrzg474C474&o=5&pid=21.1&w=160&h=105'
        },
        {
            id: 43,
            nama: 'Celana Jeans',
            harga: 100000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.TEXPAuIJrOKPXsMKHq68lgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 44,
            nama: 'Sepatu Sneakers',
            harga: 2100000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.PeqSYE7Pz8Sg3vKpnhl5KQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 45,
            nama: 'Topi',
            harga: 99999,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.WmsILq1Z91INfj4HC6zTDwHaFS?pid=Api&P=0&h=220'
        },
        {
            id: 46,
            nama: 'Tas Ransel',
            harga: 230000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.WLHqG3jXkOyIChAwMqDKFQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 47,
            nama: 'Kacamata Hitam',
            harga: 33560,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.dlHbJgZfJQfD1f8e25AbcgHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 48,
            nama: 'Dress',
            harga: 345000,
            gambar: 'https://tse2.mm.bing.net/th/id/OIP.oE37JV9DkEj5hTJ1rSFbWAHaM1?pid=Api&P=0&h=220'
        },
        {
            id: 49,
            nama: 'Jam Tangan',
            harga: 15000000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.OL5JaDoJ9fBfGXU23lrIrQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 50,
            nama: 'Syal',
            harga: 40000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.Ghrlumnn3Tm83Ju9R687FgHaHa?pid=Api&P=0&h=220'
        },
    ],
    perkakas: [
        {
            id: 51,
            nama: 'Palu',
            harga: 29000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.KaydvnvbOhq9TWWgMEGzJQHaGa?pid=Api&P=0&h=220'
        },
        {
            id: 52,
            nama: 'Obeng',
            harga: 12500,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.dIw4j33p-AjswyWJzaXqZQHaFj?pid=Api&P=0&h=220'
        },
        {
            id: 53,
            nama: 'Tang',
            harga: 43000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.1AFuzmyXmy8CO3iCeStmTQHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 54,
            nama: 'Kunci Inggris',
            harga: 20000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.05l-gudoNV9fmbsburilogHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 55,
            nama: 'Bor Listrik',
            harga: 140500,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.Q5Z55nYyqIHFE4U_1VbOZAHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 56,
            nama: 'Meteran',
            harga: 7000,
            gambar: 'https://tse4.mm.bing.net/th/id/OIP.t6kYRMJC6IApcJ3oRpGpHwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 57,
            nama: 'Paku',
            harga: 10000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP._pCSyEfaor9kBEjeEeYt3gHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 58,
            nama: 'Sekrup',
            harga: 10000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.NkaUE1eQ2KiX5ZIMhfL-BwHaHa?pid=Api&P=0&h=220'
        },
        {
            id: 59,
            nama: 'Gergaji Tangan',
            harga: 30000,
            gambar: 'https://tse3.mm.bing.net/th/id/OIP.dru7J89Tv2QjBe4dmQJzuAHaEy?pid=Api&P=0&h=220'
        },
        {
            id: 60,
            nama: 'Kikir',
            harga: 32000,
            gambar: 'https://tse1.mm.bing.net/th/id/OIP.ejnrrvm9t0EJrXUoCtrOSAHaHa?pid=Api&P=0&h=220'
        },
    ]
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || []
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users))
}

function register() {
    const username = document.querySelector('#inputName').value
    const pass = document.querySelector('#password').value

    if(!username || !pass) {
        showError('Username dan Password tidak boleh kosong!!')
        return
    }

    const users = getUsers()

    const userExist = users.find(u => u.name === username)

    if(userExist) {
        showError('Username sudah digunakan!!')
        return
    }

    users.push({name: username, pass: pass})
    saveUsers(users)

    showSuccess('Registrasi berhasil! Silahkan login!')

    document.querySelector('#inputName').value = ''
    document.querySelector('#password').value = ''

    setTimeout(() => err.innerHTML = '', 2000)
}

async function prosesLogin() {
    const username = document.querySelector('#inputName').value
    const pass = document.querySelector('#password').value

    if(!username || !pass) {
        showError('Username dan Password tidak boleh kosong!!')
        return
    }

    const users = getUsers()

    const userExist = users.find(u => u.name === username)

    if(!userExist) {
        showError('User tidak ditemukan, silahkan registrasi dulu!')
        return
    }

    try {
        showLoading(true)
        await new Promise(resolve => setTimeout(resolve, 3000))
        const validUser = users.find(u => u.name === username && u.pass === pass)

        if(!validUser) throw 'Password Salah'

        ctn2.style.display = 'flex'
        ctn1.style.display = 'none'
    }
    catch(error) {
        showError('Nama atau Password salah!!')
    }
    finally {
        showLoading(false)
    }
}

function resetUsers() {
    localStorage.removeItem('users')

    showSuccess('Semua user berhasil dihapus')
    
    document.querySelector('#inputName').value = ''
    document.querySelector('#password').value = ''
}

function showError(message) {
    err.innerHTML = `
        <div class="card error">
            <h1>Error!!</h1>
            <p>${message}</p>
        </div>
    `
    setTimeout(() => err.innerHTML = '', 2000)
}

function showSuccess(message) {
    err.innerHTML = `
        <div class="card success">
            <h1>Success!!</h1>
            <p>${message}</p>
        </div>
    `
    setTimeout(() => err.innerHTML = '', 2000)
}

function showLoading(state) {
    if(state) {
        load.innerHTML = `
            <div class="popup-loading">
                <div class="loading"></div>
                <p>Harap tunggu...</p>
            </div>
        `
        btn.disabled = true
        btn.style.cursor = 'not-allowed'
    } else {
        load.innerHTML = ''
        btn.disabled = false
        btn.style.cursor = 'pointer'
    }
}

let keranjangTerbuka = false

function showKeranjang() {
    const keranjang = document.querySelector('#keranjang')
    keranjang.style.display = 'flex'
    keranjangTerbuka = true
}

function keluarDariKeranjang() {
    const keranjang = document.querySelector('#keranjang')
    keranjang.style.display = 'none'
    keranjangTerbuka = false
}

// Markett
let kategoriAktif = 'elektronik'

function showKategori(kategori) {
    kategoriAktif = kategori

    document.querySelectorAll('.a-produk').forEach(el => el.classList.remove('active'))

    const navItems = document.querySelectorAll('.a-produk')
    const index = ['elektronik', 'perabotan', 'makanan', 'edukasi', 'fashion', 'perkakas'].indexOf(kategori)
    navItems[index].classList.add('active')

    renderProduk()
}

let keranjang = []

function updateBadge() {
    const badge = document.querySelector('#badge')
    const totalQty = keranjang.reduce((sum, item) => sum + item.qty, 0)

    badge.innerText = totalQty
    badge.style.display = totalQty > 0 ? 'flex' : 'none'
}

function getQty(id) {
    const item = keranjang.find(p => p.id === id)
    return item ? item.qty : 0
}

function renderProduk() {
    const listProduk = produkList[kategoriAktif]
    let html = ''
    
    listProduk.forEach(p => {
        const qty = getQty(p.id)

        html += `
            <div class="card-produk">
                <img src="${p.gambar}" alt="${p.nama}">
                <h4>${p.nama}</h4>
                <p>Rp ${p.harga.toLocaleString('id-ID')}</p>

                ${
                    qty === 0
                    ? `<button onclick="tambahKeranjang(${p.id})">Tambah</button>`
                    : `
                        <div class="qty-control">
                            <button class="btnPlusMin" onclick="kurangiKeranjang(${p.id})">-</button>
                            <span class="jumlah-item">${qty}</span>
                            <button class="btnPlusMin" onclick="tambahKeranjang(${p.id})">+</button>
                        </div>
                    `
                }
            </div>    
        `
    });
    document.querySelector('#produk').innerHTML = html
}

function findProductById(id) {
    const allProduct = [
        ...produkList.elektronik,
        ...produkList.perabotan,
        ...produkList.makanan,
        ...produkList.edukasi,
        ...produkList.fashion,
        ...produkList.perkakas
    ]
    return allProduct.find(p => p.id === id)
}

function tambahKeranjang(id) {
    const produk = findProductById(id)
    if(!produk) return

    const item = keranjang.find(p => p.id === id)
    if(item) {
        item.qty += 1
    } else {
        keranjang.push({
            id: produk.id,
            nama: produk.nama,
            harga: produk.harga,
            qty: 1
        })
    }
    renderKeranjang()
    renderProduk()
    updateBadge()
}

function kurangiKeranjang(id) {
    const item = keranjang.find(p => p.id === id)
    if(!item) return

    item.qty -= 1

    if(item.qty <= 0) {
        keranjang = keranjang.filter(p => p.id !== id)
    }

    renderKeranjang()
    renderProduk()
    updateBadge()
}

function renderKeranjang() {
    const cartElement = document.querySelector('#cart')
    const totalElement = document.querySelector('#total')

    let html = ''
    let total = 0

    keranjang.forEach(item => {
        const subtotal = item.harga * item.qty
        total += subtotal

        html += `
            <li class="subtotal-section-list">
                <span>${item.nama} (${item.qty}x)</span>
                <span class="subtotal-section">
                    <p class="subtotal">Rp ${subtotal.toLocaleString('id-ID')}</p>
                    <button class="hapus-item" onclick="hapusItem(${item.id})">hapus</button>
                </span>
            </li>
        `
    })

    cartElement.innerHTML = 
        html || `<li style="list-style-type: none;">Keranjang masih kosong</li>`

    totalElement.innerHTML =
    'Rp ' + total.toLocaleString('id-Id')
}

function hapusItem(id) {
    keranjang = keranjang.filter(item => item.id !== id)
    renderKeranjang()
    renderProduk()
    updateBadge()
}

document.addEventListener('DOMContentLoaded', () => {
    renderProduk()
    renderKeranjang()
    updateBadge()
})