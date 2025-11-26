var mongoose = require('mongoose');

// 1. ADIM: Önce içerdeki küçük şemaları (Alt Dokümanlar) tanımlıyoruz.
// Saatler Şeması (hour)
var hour = new mongoose.Schema({
    days: { type: String, required: true },
    open: String,
    close: String,
    isClosed: { type: Boolean, required: false }
});

// Yorumlar Şeması (comment)
var comment = new mongoose.Schema({
    author: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 }, // Puan 0-5 arası olsun
    text: { type: String, required: true },
    date: { type: Date, default: Date.now } // Tarih girilmezse şu anı kaydet
});

// 2. ADIM: Şimdi ana şemayı (Mekan) tanımlıyoruz
var venue = new mongoose.Schema({
    name: { type: String, required: true }, // Mekan adı zorunlu
    address: String,
    rating: { type: Number, min: 0, max: 5, default: 0 },
    coordinates: { type: [Number], index: '2dsphere' }, // Harita konumu için özel format
    foodanddrink: [String], // Yiyecek içecekler bir liste (dizi) olacak
    hours: [hour],      // DİKKAT: Yukarıda tanımladığımız hour şemasını burada kullandık
    comments: [comment] // DİKKAT: Yukarıda tanımladığımız comment şemasını burada kullandık
});

// 3. ADIM: Şemayı dışarıya aç (Model oluştur)
mongoose.model('venue', venue, 'venues');