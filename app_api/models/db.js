var mongoose = require('mongoose');

//var dbURI = 'mongodb://localhost/mekanbul'; 
var dbURI= 'mongodb+srv://alp:test@cluster0.dcwyrzh.mongodb.net/?appName=Cluster0'

// BAĞLANTININ KURULMASI
mongoose.connect(dbURI);

// BAĞLANTI OLAYLARI 
mongoose.connection.on('connected', function () {
    console.log('Mongoose ' + dbURI + ' adresindeki veritabanına bağlandı\n');
});

mongoose.connection.on('error', function (err) {
    console.log('Mongoose bağlantı hatası\n: ' + err);
});

mongoose.connection.on('disconnected', function () {
    console.log('Mongoose bağlantısı kesildi\n');
});

// KAPATMA İŞLEMİ 
process.on('SIGINT', function () {
    mongoose.connection.close(function () {
        console.log('Uygulama kapatıldığı için Mongoose bağlantısı kesildi');
        process.exit(0);
    });
});

require('./venue');